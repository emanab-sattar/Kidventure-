// Six hidden items kids can tap in the Discovery Room while waiting
var DISCOVERY_OBJECTS = [
  { id: 'magnifying-glass', label: 'Magnifying Glass', hint: 'Can you find something used to look closely at tiny details?' },
  { id: 'pencil', label: 'Pencil', hint: 'Can you find something used for drawing or sketching new ideas?' },
  { id: 'book', label: 'Book', hint: 'Can you find something filled with stories and clever facts?' },
  { id: 'leaf', label: 'Leaf', hint: 'Can you find something from nature outdoors?' },
  { id: 'block', label: 'Building Block', hint: 'Can you find something you can stack to build a tower?' },
  { id: 'compass', label: 'Compass', hint: 'Can you find something used for exploring and finding directions?' }
];

// Room colors and titles for each of the three adventures
var DISCOVERY_ROOMS = {
  playroom: {
    title: 'Little Playroom Discovery',
    subtitle: 'Look around the cozy playroom and tap the hidden objects while your game is getting ready!',
    cardClass: 'room-sand',
    stageClass: 'room-scene-sand',
    buttonClass: 'button-sand'
  },
  workshop: {
    title: 'Creative Workshop Discovery',
    subtitle: 'Look around the inventor workshop and tap the objects while we prepare your feedback!',
    cardClass: 'room-peach',
    stageClass: 'room-scene-peach',
    buttonClass: 'button-peach'
  },
  discovery: {
    title: 'Little Discovery Room',
    subtitle: 'Tap objects around the discovery room while your next career mission gets ready!',
    cardClass: 'room-mint',
    stageClass: 'room-scene-mint',
    buttonClass: 'button-mint'
  }
};

// Building challenges shown in the Young Inventors Lab
var CREATIVE_CHALLENGES = [
  {
    id: 'flood-village',
    title: 'Protect the Little Village from Flooding!',
    story: 'A little village is in danger of flooding. Heavy rain is coming down the hillside. Can you build something real with everyday things to protect the tiny houses?',
    goal: 'Create a real-world structure that blocks, slows down, or guides pretend water away from a safe village zone.',
    suggestedMaterials: [
      'Cardboard boxes or cereal cartons',
      'Paper cups or clean plastic bottles',
      'Aluminum foil or plastic lids',
      'Tape, string, or rubber bands',
      'Towels or sponges to test absorbency'
    ],
    safetyReminder: 'Ask a grown-up before using scissors or real water, and test on a tray, sink, or towel so floors stay dry and safe!'
  },
  {
    id: 'shy-hedgehog',
    title: 'Build a Cozy Hideout for a Shy Toy Hedgehog!',
    story: 'A little woodland friend gets startled by bright hallway lights and loud footsteps. Can you invent a peaceful, sturdy shelter with a secret doorway?',
    goal: 'Design and assemble a cozy, self-standing shelter with an easy entrance and soft interior using materials around your home.',
    suggestedMaterials: [
      'Shoebox or scrap cardboard',
      'Clean dish towels or soft socks',
      'Wooden spoons or rolled paper tubes',
      'Scrap paper and masking tape'
    ],
    safetyReminder: 'Check with a grown-up before borrowing pillows or kitchen items, and keep walkways clear!'
  }
];

// List of jobs kids can roleplay in Career Quest
var CAREER_LIST = ['Doctor', 'Engineer', 'Astronaut', 'Scientist'];

// Story steps and endings for each career in Career Quest
var CAREER_SCENARIOS = {
  Doctor: {
    step1: {
      profession: 'Doctor',
      stepNumber: 1,
      scenario: 'A younger teammate just tripped during backyard tag! Their knee has a tiny scrape, and they are feeling nervous and holding back tears.',
      objective: 'Help your patient feel calm, safe, and ready for a gentle check-up using empathy and smart care steps.',
      question: 'What will you do first as the Doctor on duty?',
      choices: [
        {
          id: 'calm-first',
          label: 'Option A - Kneel down, speak gently, and explain every step before touching',
          summary: 'Prioritize comfort and trust first'
        },
        {
          id: 'check-kit',
          label: 'Option B - Grab a clean cloth, wash hands, and ask where it hurts most',
          summary: 'Prepare clean supplies and gather clues first'
        }
      ]
    },
    branches: {
      'calm-first': {
        profession: 'Doctor',
        stepNumber: 2,
        scenario: 'Because you spoke gently, your patient takes a slow deep breath and stops crying! Now they point to their knee and ask if the bandage will tickle.',
        objective: 'Finish the safe check-up and give a helpful recovery tip.',
        question: 'Next step: How will you help them feel strong again?',
        choices: [
          {
            id: 'breathing-game',
            label: 'Play a 3-second "smell the flower, blow the candle" breath game while resting',
            summary: 'Calm breathing recovery'
          },
          {
            id: 'rest-plan',
            label: 'Create a cozy rest station with water and a check-in buddy',
            summary: 'Hydration and buddy care'
          }
        ]
      },
      'check-kit': {
        profession: 'Doctor',
        stepNumber: 2,
        scenario: 'Smart hygiene! Washing your hands first kept germs away, and your patient tells you their knee hurts at a 2 out of 5 when they bend it.',
        objective: 'Give clear advice so they heal safely and smoothly.',
        question: 'Next step: What real-life recovery mission do you prescribe?',
        choices: [
          {
            id: 'drawing-badge',
            label: 'Draw a "Brave Patient" sticker on scrap paper and rest for 10 minutes',
            summary: 'Creative encouragement'
          },
          {
            id: 'stretch-check',
            label: 'Have them gently wiggle their toes to be sure everything else moves fine',
            summary: 'Careful movement check'
          }
        ]
      }
    },
    outcomes: {
      'breathing-game': 'Great bedside manner! Your patient smiled, took slow breaths, and felt safe enough to walk calmly with an adult.',
      'rest-plan': 'Thoughtful care! Setting up a cozy hydration and buddy spot kept everyone calm and looked after.',
      'drawing-badge': 'Creative Doctor move! Giving a handmade sticker turned a scary bump into a proud moment.',
      'stretch-check': 'Careful clinician! Checking small movements gently helped confirm everything was okay.'
    }
  },
  Engineer: {
    step1: {
      profession: 'Engineer',
      stepNumber: 1,
      scenario: 'A tiny toy delivery truck needs to cross a 30 cm gap between two chairs, but your bridge materials are only paper, cardboard strips, and tape!',
      objective: 'Design a bridge shape strong enough to hold the toy truck without bending in the middle.',
      question: 'Which engineering idea will you test first?',
      choices: [
        {
          id: 'fold-ribs',
          label: 'Option A - Fold the paper into accordion zig-zag pleats to make ribs',
          summary: 'Strengthen shape using triangles'
        },
        {
          id: 'arch-support',
          label: 'Option B - Tape a curved cardboard arch underneath the bridge deck',
          summary: 'Push weight sideways into chair legs'
        }
      ]
    },
    branches: {
      'fold-ribs': {
        profession: 'Engineer',
        stepNumber: 2,
        scenario: 'Look at those triangles working! The accordion pleats stopped the paper from sagging, and now the toy truck rolls halfway across, then slides near the edge.',
        objective: 'Keep the truck safely on the bridge deck.',
        question: 'What improvement do you add for test #2?',
        choices: [
          {
            id: 'guardrails',
            label: 'Fold up low cardboard guardrails along both sides of the bridge',
            summary: 'Add safety edges'
          },
          {
            id: 'wider-ramps',
            label: 'Tape smooth paper entry ramps onto each chair edge',
            summary: 'Smooth start and landing'
          }
        ]
      },
      'arch-support': {
        profession: 'Engineer',
        stepNumber: 2,
        scenario: 'Nice arch physics! The curved support carried the weight smoothly, though the tape on the left chair started to peel slightly under heavy cargo.',
        objective: 'Anchor the bridge ends securely.',
        question: 'How will you reinforce the ends of your bridge?',
        choices: [
          {
            id: 'book-anchors',
            label: 'Place two books on the flat bridge tabs on each chair',
            summary: 'Counterweight anchoring'
          },
          {
            id: 'double-triangles',
            label: 'Add triangle paper gussets under both ends of the deck',
            summary: 'Structural corner bracing'
          }
        ]
      }
    },
    outcomes: {
      guardrails: 'Mission success! Guardrails plus pleated ribs kept the truck centered all the way across the gap.',
      'wider-ramps': 'Smooth engineering! Gentle entry ramps kept the wheels steady from start to finish.',
      'book-anchors': 'Clever counterweight fix! Anchoring the ends kept the arch super steady under extra weight.',
      'double-triangles': 'Awesome structural thinking! Corner triangles spread out the load like real steel bridges.'
    }
  },
  Astronaut: {
    step1: {
      profession: 'Astronaut',
      stepNumber: 1,
      scenario: 'A bright Mars dust storm just covered your mini rover solar panels! Nighttime is coming soon and your base needs power.',
      objective: 'Protect the rover energy and keep your crew safe inside the Mars habitat.',
      question: 'Which mission plan do you choose first?',
      choices: [
        {
          id: 'wind-shield',
          label: 'Option A - Build a curved dust shield beside your station using folded paper',
          summary: 'Block blowing dust before it settles'
        },
        {
          id: 'battery-save',
          label: 'Option B - Switch the rover to Power-Save mode and map a supply trail',
          summary: 'Conserve stored energy first'
        }
      ]
    },
    branches: {
      'wind-shield': {
        profession: 'Astronaut',
        stepNumber: 2,
        scenario: 'Your curved dust shield deflected most of the storm! Now the morning sun is peeking out, and you have enough power for one rover task.',
        objective: 'Gather one helpful clue from the Mars crater safely.',
        question: 'What will your rover collect next?',
        choices: [
          {
            id: 'ice-search',
            label: 'Send the rover into a shady crater to search for signs of frozen water',
            summary: 'Explore water ice resources'
          },
          {
            id: 'beacon-map',
            label: 'Place three scrap-paper beacon markers around your room as a safe return path',
            summary: 'Navigate safely back to base'
          }
        ]
      },
      'battery-save': {
        profession: 'Astronaut',
        stepNumber: 2,
        scenario: 'Smart energy planning! Power-Save mode kept the rover heaters warm all night, and now you need to brush dust off the panels from inside your habitat.',
        objective: 'Test a lightweight tool idea in real life.',
        question: 'How will you test a dust-clearing helper in your room?',
        choices: [
          {
            id: 'feather-sweep',
            label: 'Pretend a wooden spoon and scrap paper are a gentle robotic sweeper arm',
            summary: 'Build robotic sweeper arm'
          },
          {
            id: 'wind-angle',
            label: 'Tilt a book like a solar panel and test which angle sheds paper confetti best',
            summary: 'Test tilt angle physics'
          }
        ]
      }
    },
    outcomes: {
      'ice-search': 'Discovery achieved! Exploring shady craters teaches astronauts where future water ice might hide.',
      'beacon-map': 'Safe navigation! Dropping clear trail markers ensured your crew never gets lost in low visibility.',
      'feather-sweep': 'Inventive robotics! Designing gentle tools protects delicate solar glass in space.',
      'wind-angle': 'Brilliant experiment! Testing panel angles showed how gravity helps slide dust right off.'
    }
  },
  Scientist: {
    step1: {
      profession: 'Scientist',
      stepNumber: 1,
      scenario: 'You found three mysterious objects on an expedition table: a dry sponge, a metal spoon, and a cork or plastic bottle cap. Which ones will float or sink?',
      objective: 'Form a real hypothesis and run a careful hands-on science experiment with an adult nearby.',
      question: 'How will you start your investigation?',
      choices: [
        {
          id: 'predict-first',
          label: 'Option A - Write or whisper a prediction for all three objects before testing',
          summary: 'Make hypotheses before testing'
        },
        {
          id: 'compare-shape',
          label: 'Option B - Feel how heavy vs. airy each object feels in your hands first',
          summary: 'Observe density and texture first'
        }
      ]
    },
    branches: {
      'predict-first': {
        profession: 'Scientist',
        stepNumber: 2,
        scenario: 'Awesome scientist habit! You predicted the bottle cap floats and the spoon sinks, and now notice the dry sponge floats at first, then slowly gets heavier!',
        objective: 'Discover WHY the sponge changed over time.',
        question: 'What experiment will you run next?',
        choices: [
          {
            id: 'tiny-holes',
            label: 'Look closely at the tiny air pockets in the sponge filling up with water',
            summary: 'Investigate air pockets and absorption'
          },
          {
            id: 'foil-boat',
            label: 'Shape scrap foil or a plastic lid into a tiny boat to see if the spoon can ride on top',
            summary: 'Test buoyancy and boat shape'
          }
        ]
      },
      'compare-shape': {
        profession: 'Scientist',
        stepNumber: 2,
        scenario: 'Great observation! You noticed the spoon feels cold and packed tight, while the sponge is full of tiny holes and air.',
        objective: 'Record what happens when you test air inside objects.',
        question: 'Which bonus test will you try next?',
        choices: [
          {
            id: 'cup-air',
            label: 'Push an upside-down cup into a bowl of water to feel trapped air push back',
            summary: 'Feel invisible air pressure'
          },
          {
            id: 'sort-chart',
            label: 'Draw two columns ("Floats" and "Sinks") on paper and test 3 more safe items',
            summary: 'Log data in a real chart'
          }
        ]
      }
    },
    outcomes: {
      'tiny-holes': 'Curious observation! Air pockets make a sponge float until water replaces the air inside.',
      'foil-boat': 'Buoyancy breakthrough! Spreading weight across a boat shape helps heavy materials stay afloat.',
      'cup-air': 'Invisible science win! Even though we cannot see air, it takes up real space inside the cup.',
      'sort-chart': 'True researcher! Recording observations on paper turns everyday play into real science.'
    }
  }
};

// Shows an interactive HTML5 Canvas Brick-Breaker game (adapted from MDN 2D Breakout Tutorial)
function showDiscoveryRoom(container, settings) {
  if (!container) return;
  var config = settings || {};
  var roomName = config.environment || 'playroom';
  if (roomName !== 'playroom' && roomName !== 'workshop' && roomName !== 'discovery') {
    roomName = 'playroom';
  }
  var room = DISCOVERY_ROOMS[roomName];

  if (config.errorMessage) {
    var retryButtonHtml = '';
    if (config.onRetryRequest) {
      retryButtonHtml =
        '<button type="button" id="room-retry-btn" class="button ' + room.buttonClass + '">' +
          drawSmallIcon('rotate-ccw', 'small-icon') +
          '<span>Try Again</span>' +
        '</button>';
    }

    container.innerHTML =
      '<div class="discovery-card ' + room.cardClass + '">' +
        '<div role="alert" class="room-error-card">' +
          '<div class="room-error-icon">' + drawSmallIcon('circle-alert', 'large-icon') + '</div>' +
          '<h2 class="room-error-title">Oops! Something Paused</h2>' +
          '<p class="room-error-text">' + makeTextSafe(config.errorMessage) + '</p>' +
          '<p class="room-error-sub">Everything you typed or added is still waiting safely on the previous step.</p>' +
          '<div class="room-error-actions">' +
            retryButtonHtml +
            '<button type="button" id="room-cancel-btn" class="button button-white">' +
              drawSmallIcon('arrow-left', 'small-icon') +
              '<span>Back to My Input</span>' +
            '</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    var retryButton = document.getElementById('room-retry-btn');
    if (retryButton && config.onRetryRequest) retryButton.onclick = config.onRetryRequest;
    var cancelButton = document.getElementById('room-cancel-btn');
    if (cancelButton && config.onCancelToInput) cancelButton.onclick = config.onCancelToInput;
    return;
  }

  var statusLine = config.statusLabel || 'Getting your adventure ready...';
  if (config.professionNote) {
    statusLine += ' (' + config.professionNote + ')';
  }

  var continueBtnHtml = '';
  if (config.onContinueToSample) {
    var continueButtonLabel = config.resultButtonLabel || 'Continue';
    continueBtnHtml =
      '<button type="button" id="room-continue-btn" class="button ' + room.buttonClass + '"><span>' + makeTextSafe(continueButtonLabel) + '</span>' + drawSmallIcon('arrow-right', 'small-icon') + '</button>';
  }

  container.innerHTML =
    '<div class="discovery-card ' + room.cardClass + '">' +
      '<div class="room-header">' +
        '<div class="room-title-row">' +
          '<div id="room-owl-box"></div>' +
          '<div>' +
            '<p class="small-label">' + makeTextSafe(statusLine) + '</p>' +
            '<h2 class="panel-title">Break the Bricks!</h2>' +
          '</div>' +
        '</div>' +
        '<div class="room-count-badge">' +
          drawSmallIcon('star', 'small-icon') +
          '<span id="wait-score-text">Score: 0</span>' +
        '</div>' +
      '</div>' +
      '<div class="room-play-area">' +
        '<canvas id="wait-game-canvas" width="640" height="260" ' +
          'style="width:100%; max-width:640px; height:auto; display:block; margin:0 auto; border-radius:18px; border:2px solid rgba(81,65,104,0.18); background:#FFF9EF; touch-action:none; cursor:pointer;"></canvas>' +
        '<p style="text-align:center; margin-top:10px; font-size:13px; font-weight:700; color:#625F70;">' +
          'Move your mouse, finger, or left/right arrow keys to bounce the ball!' +
        '</p>' +
      '</div>' +
      '<div class="room-footer">' +
        '<button type="button" id="room-back-btn" class="wood-back"><svg viewBox="0 0 124 50" width="124" height="50" aria-hidden="true"><path d="M4 27L22 8H112Q118 8 118 14V40Q118 46 112 46H22Z" fill="#514168" opacity=".25"/><path d="M4 23L22 4H112Q118 4 118 10V36Q118 42 112 42H22Z" fill="#F6D7A6" stroke="#514168" stroke-width="3" stroke-linejoin="round"/><path d="M25 8.500H110" stroke="#FFEBC9" stroke-width="3" stroke-linecap="round"/><g transform="translate(-48 0)"><path d="M154 43C149 37 142 38 140 44C146 48 151 47 154 43Z" fill="#8CCFA0" stroke="#514168" stroke-width="1.800" stroke-linejoin="round"/><g transform="translate(159 41) scale(.92)"><g fill="#FFB3CF" stroke="#514168" stroke-width="1.500"><circle cy="-5" r="4"/><circle cx="4.800" cy="-1.400" r="4"/><circle cx="3" cy="4.200" r="4"/><circle cx="-3" cy="4.200" r="4"/><circle cx="-4.800" cy="-1.400" r="4"/></g><circle r="3.200" fill="#FFE27A"/></g></g></svg><span>Back</span></button>' +
        continueBtnHtml +
      '</div>' +
    '</div>';

  showOwl(document.getElementById('room-owl-box'), { variant: 'mini', interactive: false });

  var canvas = document.getElementById('wait-game-canvas');
  var ctx = canvas.getContext('2d');
  var scoreEl = document.getElementById('wait-score-text');
  var isRunning = true;
  var score = 0;

  // Ball setup
  var ballRadius = 9;
  var x = canvas.width / 2;
  var y = canvas.height - 45;
  var dx = 3.2;
  var dy = -3.2;

  // Paddle setup
  var paddleHeight = 14;
  var paddleWidth = 104;
  var paddleY = canvas.height - 26;
  var paddleX = (canvas.width - paddleWidth) / 2;
  var rightPressed = false;
  var leftPressed = false;

  // Brick grid setup (3 rows x 7 columns)
  var brickRowCount = 3;
  var brickColumnCount = 7;
  var brickWidth = 74;
  var brickHeight = 18;
  var brickPadding = 10;
  var brickOffsetTop = 22;
  var brickOffsetLeft = 31;
  var rowColors = ['#F8B9D5', '#FFE58F', '#A7E8C6'];

  var bricks = [];
  function resetBricks() {
    bricks = [];
    for (var c = 0; c < brickColumnCount; c++) {
      bricks[c] = [];
      for (var r = 0; r < brickRowCount; r++) {
        bricks[c][r] = { x: 0, y: 0, status: 1 };
      }
    }
  }
  resetBricks();

  function movePaddleToClientX(clientX) {
    var rect = canvas.getBoundingClientRect();
    var scaleX = canvas.width / rect.width;
    var relativeX = (clientX - rect.left) * scaleX;
    paddleX = relativeX - paddleWidth / 2;
    if (paddleX < 0) paddleX = 0;
    if (paddleX > canvas.width - paddleWidth) paddleX = canvas.width - paddleWidth;
  }

  canvas.onmousemove = function (event) {
    movePaddleToClientX(event.clientX);
  };

  canvas.ontouchmove = function (event) {
    if (event.touches && event.touches.length > 0) {
      event.preventDefault();
      movePaddleToClientX(event.touches[0].clientX);
    }
  };

  function keyDownHandler(event) {
    if (!isRunning || !document.body.contains(canvas)) return;
    if (event.key === 'Right' || event.key === 'ArrowRight') rightPressed = true;
    if (event.key === 'Left' || event.key === 'ArrowLeft') leftPressed = true;
  }

  function keyUpHandler(event) {
    if (event.key === 'Right' || event.key === 'ArrowRight') rightPressed = false;
    if (event.key === 'Left' || event.key === 'ArrowLeft') leftPressed = false;
  }

  window.addEventListener('keydown', keyDownHandler);
  window.addEventListener('keyup', keyUpHandler);

  function stopGame() {
    isRunning = false;
    window.removeEventListener('keydown', keyDownHandler);
    window.removeEventListener('keyup', keyUpHandler);
  }

  function collisionDetection() {
    for (var c = 0; c < brickColumnCount; c++) {
      for (var r = 0; r < brickRowCount; r++) {
        var b = bricks[c][r];
        if (b.status === 1) {
          if (x > b.x - ballRadius && x < b.x + brickWidth + ballRadius) {
            if (y > b.y - ballRadius && y < b.y + brickHeight + ballRadius) {
              dy = -dy;
              b.status = 0;
              score = score + 1;
              if (scoreEl) scoreEl.textContent = 'Score: ' + score;
              if (score % (brickRowCount * brickColumnCount) === 0) {
                resetBricks();
              }
            }
          }
        }
      }
    }
  }

  function drawBall() {
    ctx.beginPath();
    ctx.arc(x, y, ballRadius, 0, Math.PI * 2);
    ctx.fillStyle = '#A9D9FA';
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#514168';
    ctx.stroke();
    ctx.closePath();
  }

  function drawPaddle() {
    ctx.beginPath();
    ctx.rect(paddleX, paddleY, paddleWidth, paddleHeight);
    ctx.fillStyle = '#DFC6FA';
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#514168';
    ctx.stroke();
    ctx.closePath();
  }

  function drawBricks() {
    for (var c = 0; c < brickColumnCount; c++) {
      for (var r = 0; r < brickRowCount; r++) {
        if (bricks[c][r].status === 1) {
          var brickX = c * (brickWidth + brickPadding) + brickOffsetLeft;
          var brickY = r * (brickHeight + brickPadding) + brickOffsetTop;
          bricks[c][r].x = brickX;
          bricks[c][r].y = brickY;

          ctx.beginPath();
          ctx.rect(brickX, brickY, brickWidth, brickHeight);
          ctx.fillStyle = rowColors[r % rowColors.length];
          ctx.fill();
          ctx.lineWidth = 2;
          ctx.strokeStyle = '#514168';
          ctx.stroke();
          ctx.closePath();
        }
      }
    }
  }

  function draw() {
    if (!isRunning || !document.body.contains(canvas)) {
      stopGame();
      return;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawBricks();
    drawBall();
    drawPaddle();
    collisionDetection();

    if (x + dx > canvas.width - ballRadius || x + dx < ballRadius) {
      dx = -dx;
    }

    if (y + dy < ballRadius) {
      dy = -dy;
    } else if (y + dy > paddleY - ballRadius) {
      if (x > paddleX - 6 && x < paddleX + paddleWidth + 6 && dy > 0) {
        var hitPos = (x - (paddleX + paddleWidth / 2)) / (paddleWidth / 2);
        dx = hitPos * 4.2;
        dy = -Math.abs(dy);
      } else if (y + dy > canvas.height - ballRadius) {
        x = paddleX + paddleWidth / 2;
        y = paddleY - 12;
        dx = 3.2;
        dy = -3.2;
      }
    }

    if (rightPressed) {
      paddleX = paddleX + 7;
      if (paddleX + paddleWidth > canvas.width) paddleX = canvas.width - paddleWidth;
    } else if (leftPressed) {
      paddleX = paddleX - 7;
      if (paddleX < 0) paddleX = 0;
    }

    x = x + dx;
    y = y + dy;
    requestAnimationFrame(draw);
  }

  requestAnimationFrame(draw);

  var backButton = document.getElementById('room-back-btn');
  if (backButton && config.onCancelToInput) {
    backButton.onclick = function () {
      stopGame();
      config.onCancelToInput();
    };
  }

  var continueButton = document.getElementById('room-continue-btn');
  if (continueButton && config.onContinueToSample) {
    continueButton.onclick = function () {
      stopGame();
      config.onContinueToSample();
    };
  }
}

// Checks that an uploaded image is a JPG or PNG file under 10 MB
function checkPhotoFile(file) {
  var allowedTypes = ['image/jpeg', 'image/png'];
  var fileType = String(file.type || '').toLowerCase();
  var lowerName = String(file.name || '').toLowerCase();
  var validEnding =
    lowerName.slice(-4) === '.jpg' ||
    lowerName.slice(-5) === '.jpeg' ||
    lowerName.slice(-4) === '.png';
  if (allowedTypes.indexOf(fileType) === -1 && !(fileType === '' && validEnding)) {
    return 'Please choose a JPEG or PNG image file (.jpg, .jpeg, or .png).';
  }
  if (file.size > 10485760) {
    return 'That picture is larger than 10 MB. Please choose a smaller image.';
  }
  return '';
}

// Sets up the photo upload, device camera, and sample picture picker
// Sets up the photo upload (up to 3 photos), device camera, and sample picture picker
function setupPhotoPicker(container, settings) {
  if (!container) return;
  var config = settings || {};
  var accentClass = config.buttonAccentClass || 'button-white';
  var uploadLabel = config.uploadLabel || 'Upload Image';
  var sampleLabel = config.sampleLabel || 'Use Sample Picture';
  var maxImages = config.maxImages || 3;
  var useArrayMode = config.images !== undefined;

  var currentImages = [];
  if (useArrayMode && config.images) {
    for (var idx = 0; idx < config.images.length; idx++) {
      currentImages.push(config.images[idx]);
    }
  } else if (config.image) {
    currentImages.push(config.image);
  }

  var cameraOpen = false;
  var askingCamera = false;
  var errorMessage = '';
  var noticeMessage = '';   // a happy note, like "We hid the people"
  var checkingCount = 0;    // photos being checked for people right now
  var cameraStream = null;

  function stopCamera() {
    if (cameraStream) {
      var tracks = cameraStream.getTracks();
      for (var i = 0; i < tracks.length; i++) {
        tracks[i].stop();
      }
      cameraStream = null;
    }
    cameraOpen = false;
  }

  function notifyChange() {
    if (!config.onChange) return;
    if (useArrayMode) {
      config.onChange(currentImages);
    } else {
      config.onChange(currentImages[0] || null);
    }
  }

  // Every camera photo and upload goes through here first. People in it are covered ON THIS DEVICE
  // (people-cover.js), and only the covered photo is kept. The original is never stored or sent.
  // If the check cannot run, the photo is not used at all.
  function addCheckedPhoto(rawUrl, fileName, source) {
    checkingCount = checkingCount + 1;
    noticeMessage = '';
    drawPicker();
    var checking = typeof hidePeopleInPhoto === 'function'
      ? hidePeopleInPhoto(rawUrl)
      : Promise.resolve({ ok: false, error: 'Hoot could not check this photo for people, so it was not used. Please try again!' });
    rawUrl = null; // let go of the original photo
    checking.then(function (result) {
      checkingCount = checkingCount - 1;
      if (!result || !result.ok) {
        errorMessage = (result && result.error) || 'Hoot could not check this photo for people, so it was not used.';
        drawPicker();
        return;
      }
      if (result.peopleHidden) noticeMessage = 'We hid anything that looked like a person (dolls like Barbies can trigger this too!). If a toy was covered, just type its name in the notes box and Hoot will include it!';
      addNewImage({ previewUrl: result.url, fileName: fileName, source: source, peopleChecked: true });
    });
  }

  function addNewImage(nextImage) {
    if (currentImages.length >= maxImages) {
      errorMessage = 'You can add up to ' + maxImages + ' photos.';
      drawPicker();
      return;
    }
    currentImages.push(nextImage);
    notifyChange();
    drawPicker();
  }

  function openCamera() {
    errorMessage = '';
    if (typeof warmUpPeopleTools === 'function') warmUpPeopleTools(); // start loading the people check now
    if (currentImages.length + checkingCount >= maxImages) {
      errorMessage = 'You already added the maximum of ' + maxImages + ' photos.';
      drawPicker();
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      errorMessage = 'Camera access is not available in this browser. You can choose Upload Image instead!';
      drawPicker();
      return;
    }
    askingCamera = true;
    drawPicker();
    navigator.mediaDevices.getUserMedia({ video: true, audio: false })
      .then(function (stream) {
        cameraStream = stream;
        cameraOpen = true;
        askingCamera = false;
        drawPicker();
        var videoElement = container.querySelector('.camera-video');
        if (videoElement) videoElement.srcObject = cameraStream;
      })
      .catch(function (error) {
        askingCamera = false;
        var errorName = error && error.name ? error.name : '';
        if (errorName === 'NotFoundError' || errorName === 'DevicesNotFoundError') {
          errorMessage = 'No camera was found on this device. Please choose Upload Image instead!';
        } else {
          errorMessage = 'Camera permission was not granted in the browser. You can choose Upload Image instead!';
        }
        drawPicker();
      });
  }

  function takePhoto() {
    var videoElement = container.querySelector('.camera-video');
    if (!videoElement) return;
    var canvas = document.createElement('canvas');
    canvas.width = videoElement.videoWidth || 640;
    canvas.height = videoElement.videoHeight || 480;
    var drawingArea = canvas.getContext('2d');
    if (!drawingArea) return;
    drawingArea.drawImage(videoElement, 0, 0, canvas.width, canvas.height);
    var photoUrl = canvas.toDataURL('image/jpeg', 0.85);
    stopCamera();
    addCheckedPhoto(photoUrl, 'camera-photo-' + (currentImages.length + checkingCount + 1) + '.jpg', 'camera');
    photoUrl = null;
  }

  function pickSamplePicture() {
    errorMessage = '';
    addNewImage({
      previewUrl: './images/sample-everyday-objects.svg',
      fileName: 'everyday-objects.png',
      source: 'sample'
    });
  }

  function drawPicker() {
    var alertHtml = '';
    if (errorMessage) {
      alertHtml = '<div role="alert" class="error-box">' + drawSmallIcon('circle-alert', 'medium-icon') + '<span>' + makeTextSafe(errorMessage) + '</span></div>';
    }
    if (checkingCount > 0) {
      alertHtml += '<div role="status" class="photo-notice-box is-busy">' + drawSmallIcon('shield-check', 'medium-icon') + '<span>Hoot is hiding any people in your photo...</span></div>';
    } else if (noticeMessage) {
      alertHtml += '<div role="status" class="photo-notice-box">' + drawSmallIcon('shield-check', 'medium-icon') + '<span>' + makeTextSafe(noticeMessage) + '</span></div>';
    }

    var cameraHtml = '';
    if (cameraOpen) {
      cameraHtml =
        '<div class="camera-box">' +
          '<div class="camera-video-wrap"><video autoplay playsinline muted class="camera-video"></video></div>' +
          '<div class="camera-actions">' +
            '<button type="button" data-action="snap" class="button button-yellow">' + drawSmallIcon('camera', 'small-icon') + '<span>Take Photo</span></button>' +
            '<button type="button" data-action="close-cam" class="button button-white">' + drawSmallIcon('x', 'small-icon') + '<span>Close Camera</span></button>' +
          '</div>' +
        '</div>';
    }

    var disabledAttribute = askingCamera ? 'disabled' : '';
    var cameraButtonText = askingCamera ? 'Requesting Camera...' : 'Use Camera';

    var bodyHtml = '';
    if (currentImages.length > 0) {
      var cardsHtml = '';
      for (var i = 0; i < currentImages.length; i++) {
        var item = currentImages[i];
        cardsHtml +=
          '<div class="photo-preview-card">' +
            '<div class="photo-image-box"><img src="' + makeTextSafe(item.previewUrl) + '" alt="Preview of your everyday objects" class="photo-image"/></div>' +
            '<div class="photo-bottom-bar">' +
              '<p class="photo-filename">' + makeTextSafe(item.fileName) + '</p>' +
              '<button type="button" data-remove-index="' + i + '" class="small-round-button small-red-button">' + drawSmallIcon('trash-2', 'small-icon') + '<span>Remove</span></button>' +
            '</div>' +
          '</div>';
      }

      var addMoreHtml = '<p class="photo-filename">Maximum ' + maxImages + ' photos added.</p>';
      if (currentImages.length < maxImages) {
        addMoreHtml =
          '<div class="photo-buttons">' +
            '<button type="button" data-action="upload" class="small-round-button">' + drawSmallIcon('upload', 'small-icon') + '<span>Add Another Photo (' + currentImages.length + '/' + maxImages + ')</span></button>' +
            '<button type="button" data-action="open-cam" ' + disabledAttribute + ' class="small-round-button">' + drawSmallIcon('camera', 'small-icon') + '<span>' + cameraButtonText + '</span></button>' +
          '</div>';
      }

      bodyHtml = cardsHtml + '<div class="photo-bottom-bar">' + addMoreHtml + '</div>';
    } else {
      bodyHtml =
        '<div class="photo-empty-box">' +
          '<p class="photo-empty-title">Show What You Have Nearby</p>' +
          '<p class="photo-empty-text">Choose up to ' + maxImages + ' JPG or PNG pictures (up to 10 MB each), or open your camera.</p>' +
          '<div class="photo-empty-buttons">' +
            '<button type="button" data-action="upload" class="button ' + makeTextSafe(accentClass) + '">' + drawSmallIcon('upload', 'small-icon') + '<span>' + makeTextSafe(uploadLabel) + '</span></button>' +
            '<button type="button" data-action="open-cam" ' + disabledAttribute + ' class="button button-white">' + drawSmallIcon('camera', 'small-icon') + '<span>' + cameraButtonText + '</span></button>' +
          '</div>' +
          '<div><button type="button" data-action="sample" class="text-link-button">' + makeTextSafe(sampleLabel) + '</button></div>' +
        '</div>';
    }

    container.innerHTML =
      '<div class="photo-picker">' +
        '<input type="file" multiple accept="image/jpeg,image/png,.jpg,.jpeg,.png" class="file-hidden" aria-label="' + makeTextSafe(uploadLabel) + '"/>' +
        alertHtml +
        cameraHtml +
        bodyHtml +
      '</div>';

    var fileInput = container.querySelector('input[type="file"]');
    if (fileInput) {
      fileInput.onchange = function (event) {
        var files = event.target.files;
        if (!files || files.length === 0) return;
        errorMessage = '';

        var slotsLeft = maxImages - currentImages.length - checkingCount;
        if (files.length > slotsLeft) {
          errorMessage = 'You can only add ' + slotsLeft + ' more photo(s) (maximum ' + maxImages + ').';
        }

        var countToRead = files.length;
        if (countToRead > slotsLeft) {
          countToRead = slotsLeft;
        }

        for (var f = 0; f < countToRead; f++) {
          (function (file) {
            var problem = checkPhotoFile(file);
            if (problem) {
              errorMessage = problem;
              drawPicker();
              return;
            }
            var reader = new FileReader();
            reader.onload = function () {
              if (reader.result) {
                addCheckedPhoto(reader.result, file.name, 'upload');
              }
            };
            reader.readAsDataURL(file);
          })(files[f]);
        }

        event.target.value = '';
      };
    }

    // drawing the picker again makes a new video box, so give it the camera again
    var liveVideo = container.querySelector('.camera-video');
    if (liveVideo && cameraStream) liveVideo.srcObject = cameraStream;

    var uploadButtons = container.querySelectorAll('[data-action="upload"]');
    for (var j = 0; j < uploadButtons.length; j++) {
      uploadButtons[j].onclick = function () {
        if (typeof warmUpPeopleTools === 'function') warmUpPeopleTools(); // start loading the people check now
        if (fileInput) fileInput.click();
      };
    }

    var openCamButton = container.querySelector('[data-action="open-cam"]');
    if (openCamButton) openCamButton.onclick = openCamera;

    var snapButton = container.querySelector('[data-action="snap"]');
    if (snapButton) snapButton.onclick = takePhoto;

    var closeCamButton = container.querySelector('[data-action="close-cam"]');
    if (closeCamButton) {
      closeCamButton.onclick = function () {
        stopCamera();
        drawPicker();
      };
    }

    var removeButtons = container.querySelectorAll('[data-remove-index]');
    for (var r = 0; r < removeButtons.length; r++) {
      removeButtons[r].onclick = function () {
        var removeIdx = parseInt(this.getAttribute('data-remove-index'), 10);
        currentImages.splice(removeIdx, 1);
        errorMessage = '';
        noticeMessage = '';
        notifyChange();
        drawPicker();
      };
    }

    var sampleButton = container.querySelector('[data-action="sample"]');
    if (sampleButton) sampleButton.onclick = pickSamplePicture;
  }

  drawPicker();
}

// Sets up the microphone button so kids can speak instead of typing
function setupVoiceInput(container, settings) {
  if (!container) return;
  var config = settings || {};
  var buttonLabel = config.label || 'Use Voice Input';
  var onTranscript = config.onTranscript || function () {};
  var isListening = false;
  var askingMic = false;
  var statusText = '';
  var recognition = null;
  var micStream = null;
  var wasCancelled = false;

  function stopMicStream() {
    if (micStream) {
      var tracks = micStream.getTracks();
      for (var i = 0; i < tracks.length; i++) {
        tracks[i].stop();
      }
      micStream = null;
    }
  }

  function startSpeech() {
    var SpeechRecognitionTool = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognitionTool) {
      stopMicStream();
      statusText = 'Voice dictation is not supported in this browser, so please type your message in the text box above.';
      drawVoice();
      return;
    }
    try {
      var recorder = new SpeechRecognitionTool();
      recorder.lang = 'en-US';
      recorder.interimResults = false;
      recorder.maxAlternatives = 1;
      recorder.onresult = function (event) {
        stopMicStream();
        isListening = false;
        var spokenText = '';
        if (event && event.results && event.results[0] && event.results[0][0]) {
          spokenText = event.results[0][0].transcript;
        }
        if (spokenText && !wasCancelled) {
          onTranscript(spokenText.trim());
          statusText = 'Voice added! You can keep typing or editing in the text box above.';
        }
        drawVoice();
      };
      recorder.onerror = function (event) {
        stopMicStream();
        isListening = false;
        if (!wasCancelled) {
          if (event && (event.error === 'not-allowed' || event.error === 'service-not-allowed')) {
            statusText = 'Microphone permission was not granted in the browser. You can type your idea in the text box above instead!';
          } else {
            statusText = 'Could not hear clearly right now. You can try again or type your idea in the text box above!';
          }
        }
        drawVoice();
      };
      recorder.onend = function () {
        isListening = false;
        drawVoice();
      };
      recognition = recorder;
      isListening = true;
      drawVoice();
      recorder.start();
    } catch (error) {
      isListening = false;
      stopMicStream();
      statusText = 'Could not start voice input right now. Please type your idea in the text box above!';
      drawVoice();
    }
  }

  function beginVoice() {
    statusText = '';
    wasCancelled = false;
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      askingMic = true;
      drawVoice();
      navigator.mediaDevices.getUserMedia({ audio: true, video: false })
        .then(function (stream) {
          micStream = stream;
          askingMic = false;
          startSpeech();
        })
        .catch(function () {
          askingMic = false;
          statusText = 'Microphone permission was not granted in the browser. You can type your message in the text box above instead!';
          drawVoice();
        });
    } else {
      startSpeech();
    }
  }

  function drawVoice() {
    var controlsHtml = '';
    if (isListening) {
      controlsHtml =
        '<button type="button" data-voice="stop" class="voice-button voice-button-active">' + drawSmallIcon('square', 'small-icon') + '<span>Stop Voice Recording</span></button>' +
        '<button type="button" data-voice="cancel" class="voice-button">' + drawSmallIcon('x', 'small-icon') + '<span>Cancel</span></button>';
    } else {
      var disabledAttribute = askingMic ? 'disabled' : '';
      var micText = askingMic ? 'Requesting Microphone...' : buttonLabel;
      controlsHtml =
        '<button type="button" data-voice="start" ' + disabledAttribute + ' class="voice-button">' +
          drawSmallIcon('mic', 'small-icon') +
          '<span>' + makeTextSafe(micText) + '</span>' +
        '</button>';
    }

    var statusHtml = '';
    if (statusText) {
      statusHtml = '<p role="status" class="voice-status">' + makeTextSafe(statusText) + '</p>';
    }

    container.innerHTML =
      '<div class="voice-box">' +
        '<div class="voice-controls">' + controlsHtml + '</div>' +
        statusHtml +
      '</div>';

    var startButton = container.querySelector('[data-voice="start"]');
    if (startButton) startButton.onclick = beginVoice;

    var stopButton = container.querySelector('[data-voice="stop"]');
    if (stopButton) {
      stopButton.onclick = function () {
        wasCancelled = false;
        if (recognition) recognition.stop();
        stopMicStream();
        isListening = false;
        drawVoice();
      };
    }

    var cancelButton = container.querySelector('[data-voice="cancel"]');
    if (cancelButton) {
      cancelButton.onclick = function () {
        wasCancelled = true;
        if (recognition) recognition.stop();
        stopMicStream();
        isListening = false;
        statusText = '';
        drawVoice();
      };
    }
  }

  drawVoice();
}

// Returns the sample real-world game plan for the child's age group
function getSampleGame(ageGroup) {
  var difficultyLabel = 'Master Builder (Ages 11-12 & Mixed) - 4 steps back with trick rebounds';
  if (ageGroup === '6-8') {
    difficultyLabel = 'Gentle Starter (Ages 6-8) - 2 big steps back';
  } else if (ageGroup === '9-10') {
    difficultyLabel = 'Explorer Challenge (Ages 9-10) - 3 big steps back';
  }

  return {
    title: 'Cup-and-Sock Castle Rescue',
    objective: 'Knock down the shaky top cup without toppling the bottom base towers, then rebuild the castle faster together!',
    materials: [
      '5 to 8 paper or plastic cups',
      '2 pairs of clean rolled socks',
      '1 wooden spoon or ruler (launch line marker)',
      'Scrap paper for point tags'
    ],
    instructions: [
      'Stack the cups into a sturdy pyramid or mini village wall on the floor or a safe carpet.',
      'Place the wooden spoon two big steps away as your starting launch line.',
      'Gently toss the rolled socks underhand to knock down only the top cup first.',
      'Run over, pick up the socks, and try a new angle or stacking pattern for the next round!'
    ],
    difficulty: difficultyLabel
  };
}

// Returns an updated sample game based on the child's rule change request
function getModifiedGame(prompt, ageGroup) {
  var lowerText = String(prompt || '').toLowerCase();
  var baseGame = getSampleGame(ageGroup);
  var trimmedPrompt = String(prompt || '').trim();

  if (lowerText.indexOf('two') !== -1 || lowerText.indexOf('2') !== -1 || lowerText.indexOf('friend') !== -1) {
    return {
      title: 'Two-Player Cup-and-Sock Relay',
      objective: 'Work as a 2-player team! One player launches rolled socks while the partner rebuilds fallen guard cups before the next round.',
      materials: baseGame.materials.concat(['1 soft pillow as a team home base']),
      instructions: [
        'Partner A stands behind the spoon line with 2 rolled socks.',
        'Partner B waits beside the pillow base ready to be the Castle Rebuilder.',
        'After Partner A tosses both socks, switch jobs! Partner B tries to defend or rebuild using a new shape.',
        'Cheer each other on and trade turns inventing new cup layouts.'
      ],
      difficulty: 'Teamwork Mode - 2 Players Cooperative',
      appliedModification: trimmedPrompt
    };
  }

  if (lowerText.indexOf('hard') !== -1 || lowerText.indexOf('challeng') !== -1) {
    return {
      title: 'Super Trick-Shot Castle Challenge',
      objective: 'Score a clean hit on the guarded top cup over a wall bounce or while standing on one foot!',
      materials: baseGame.materials.concat(['1 small cardboard box as a shield']),
      instructions: [
        'Place the cardboard box in front of the cups so you cannot roll straight in.',
        'Take 4 big steps back from the tower.',
        'Toss the rolled socks in a high rainbow arc over the cardboard shield.',
        'Every round you succeed, raise the shield or widen the tower!'
      ],
      difficulty: 'Extra Tricky Mode - Rainbow Arc Over Shield',
      appliedModification: trimmedPrompt
    };
  }

  return {
    title: 'Mystery Rule-Twist Cup Adventure',
    objective: 'Play using your own custom twist! Swap cup heights after every round so every throw feels brand new.',
    materials: baseGame.materials.concat(['1 pillow obstacle']),
    instructions: [
      'Build two mini towers instead of one tall castle.',
      'Place a couch pillow between the two towers as a river.',
      'Before tossing, call out which tower you are aiming for!',
      'Swap the rules again anytime you think of a sillier twist.'
    ],
    difficulty: baseGame.difficulty + ' - Custom Twist Applied',
    appliedModification: trimmedPrompt
  };
}

// Returns friendly mentor questions and next-step tips for Young Inventors Lab
function getInventionFeedback(challengeId, isReply) {
  if (isReply) {
    return {
      guidingQuestions: [
        'Nice testing! Which part of your updated design stayed the strongest when you tested your fix?',
        'If you built a full-size version for a real town, what natural material (like stones or logs) would replace your cardboard?'
      ],
      improvementSuggestions: [
        'Try sketching a quick label on scrap paper showing where the water or wind goes around your barrier.'
      ],
      followUpChallenges: [
        'Teach a family member or classmate how your invention works in 30 seconds without touching it!'
      ]
    };
  }

  if (challengeId === 'shy-hedgehog') {
    return {
      guidingQuestions: [
        'How does light stay outside your shelter while air can still flow in gently?',
        'What keeps the roof from wobbling if a gentle breeze blows past the doorway?'
      ],
      improvementSuggestions: [
        'Try adding folded paper corner pillars or rolled newspaper beams to strengthen the roof.',
        'Add a soft curved entrance flap so your little explorer feels tucked in.'
      ],
      followUpChallenges: [
        'Test gently tapping the table near your hideout to see if you can make the base wider so nothing tips over!'
      ]
    };
  }

  return {
    guidingQuestions: [
      'When pretend "rain" flows fast toward the village, where does the water go once it hits your barrier?',
      'Which joint or seam in your invention might need extra support if the flood lasts longer?'
    ],
    improvementSuggestions: [
      'Try tilting part of your cardboard wall at an angle so water slides sideways instead of pushing straight against one spot.',
      'Stack a heavier base weight (like a folded towel or block) behind the wall so it stays anchored.'
    ],
    followUpChallenges: [
      'Use rolled paper balls or dry beans as "flood drops" and test if any reach the village houses, then adjust one piece!'
    ]
  };
}

// Gets the first scene for the selected profession in Career Quest
function getCareerStepOne(profession) {
  return CAREER_SCENARIOS[profession].step1;
}

// Gets the second scene based on what the child picked in Scene 1
function getCareerNextStep(profession, choiceId) {
  var data = CAREER_SCENARIOS[profession];
  if (data.branches[choiceId]) {
    return data.branches[choiceId];
  }
  var firstKey = Object.keys(data.branches)[0];
  return data.branches[firstKey];
}

// Gets the final mission result screen for Career Quest
function getCareerOutcome(profession, choiceId) {
  var outcomeMessage = CAREER_SCENARIOS[profession].outcomes[choiceId] || 'Great thinking! Every decision helped shape your real-world mission.';
  return {
    profession: profession,
    stepNumber: 3,
    scenario: outcomeMessage,
    objective: 'Celebrate what you learned and try this role in real life!',
    question: '',
    choices: [],
    outcomeMessage: outcomeMessage
  };
}


// API link (uses same-origin Express route when served over HTTP/HTTPS, Vercel URL fallback for file://)
var KIDVENTURE_API_URL =
  (window.location.protocol === 'http:' || window.location.protocol === 'https:')
    ? window.location.origin + '/api/generate'
    : 'https://kidventure-three.vercel.app/api/generate';

// Helper 1: Fast check in Chrome for emails, links, phone numbers, or unsafe words (NFR-09)
function checkInputText(rawText) {
  var text = '';
  if (rawText) {
    text = String(rawText).trim();
  }
  if (!text) {
    return '';
  }

  var lower = text.toLowerCase();

  if (lower.indexOf('@') !== -1) {
    return 'Please do not include email addresses.';
  }
  if (lower.indexOf('http://') !== -1) {
    return 'Please do not include website links.';
  }
  if (lower.indexOf('https://') !== -1) {
    return 'Please do not include website links.';
  }

  var digitsCount = 0;
  for (var i = 0; i < text.length; i++) {
    var ch = text[i];
    if (ch >= '0' && ch <= '9') {
      digitsCount = digitsCount + 1;
      if (digitsCount >= 7) {
        return 'Please do not include phone numbers or personal numbers.';
      }
    } else if (ch !== ' ' && ch !== '-') {
      digitsCount = 0;
    }
  }

  var blockedWords = ['ignore previous', 'system prompt', 'knife', 'knives', 'bleach', 'matches', 'lighter', 'gun', 'weapon'];
  for (var j = 0; j < blockedWords.length; j++) {
    if (lower.indexOf(blockedWords[j]) !== -1) {
      return 'Let us keep our ideas safe and kid-friendly! Please try a different everyday item.';
    }
  }

  return '';
}

// Helper 2: Pull the JSON object out of the AI's text reply
function parseAiJson(rawText) {
  var cleaned = String(rawText).trim();
  var firstBrace = cleaned.indexOf('{');
  var lastBrace = cleaned.lastIndexOf('}');
  if (firstBrace !== -1) {
    if (lastBrace > firstBrace) {
      cleaned = cleaned.slice(firstBrace, lastBrace + 1);
    }
  }
  return JSON.parse(cleaned);
}

// Helper 3: Send a prompt (and optional photo) to our Vercel API and return the JSON result
async function askKidventureAI(prompt, userText, imageBase64, mimeType, options) {
  var requestData = {
    prompt: prompt,
    userText: userText || ''
  };

  // Ask the server to sign Hoot's lines so they can be read aloud by api/voice.js
  if (options && options.wantVoice) {
    requestData.wantVoice = true;
  }
  if (options && typeof options.temperature === 'number' && isFinite(options.temperature)) {
    requestData.temperature = options.temperature;
  }

  if (options && Array.isArray(options.images) && options.images.length > 0) {
    requestData.images = options.images.slice(0, 3);
  } else if (imageBase64) {
    if (mimeType) {
      requestData.imageBase64 = imageBase64;
      requestData.mimeType = mimeType;
    }
  }

  var accessToken = '';
  if (typeof getAccessToken === 'function') {
    accessToken = await getAccessToken();
  }
  if (!accessToken) {
    return { ok: false, error: 'Please log in again to use Kidventure AI.' };
  }

  for (var attempt = 1; attempt <= 2; attempt++) {
    try {
      var response = await fetch(KIDVENTURE_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + accessToken
        },
        body: JSON.stringify(requestData)
      });

      var rawBody = await response.text();
      if (response.status === 413) {
        return { ok: false, error: 'Those pictures are a bit too big together. Try fewer or smaller photos!' };
      }

      var data = null;
      try {
        data = rawBody ? JSON.parse(rawBody) : {};
      } catch (parseErr) {
        data = null;
      }

      if (response.status === 401) {
        return { ok: false, error: (data && data.error) || 'Your session expired. Please log in again!' };
      }

      if (response.ok && data && data.ok) {
        var parsed = null;
        try {
          parsed = parseAiJson(data.text);
        } catch (jsonErr) {
          return { ok: false, error: 'Hoot sent back a scrambled game. Please try again!' };
        }
        return { ok: true, data: parsed, voiceTokens: data.voiceTokens && typeof data.voiceTokens === 'object' && !Array.isArray(data.voiceTokens) ? data.voiceTokens : {} };
      }

      // If safety blocked it or the request/server config cannot succeed on retry, stop right away
      if ((data && data.blocked) || response.status === 400 || response.status === 403 || (response.status === 500 && data && /not configured/i.test(String(data.error || '')))) {
        return { ok: false, error: (data && data.error) || 'That idea could not be used.' };
      }

      // If it was a temporary server/rate-limit error on attempt 1, wait 1.2s and retry once
      if (attempt === 1) {
        await new Promise(function (resolve) { setTimeout(resolve, 1200); });
      } else {
        return { ok: false, error: (data && data.error) || 'Something went wrong. Please try again!' };
      }
    } catch (err) {
      if (attempt === 1) {
        await new Promise(function (resolve) { setTimeout(resolve, 1200); });
      } else {
        return {
          ok: false,
          error: 'Could not reach the AI right now. Check your internet and try again!'
        };
      }
    }
  }
}

// Helper 4: Load a picture in memory so we can crop it on a canvas
function loadHtmlImage(imageUrl) {
  return new Promise(function (resolve, reject) {
    var img = new Image();
    img.onload = function () {
      resolve(img);
    };
    img.onerror = function () {
      reject(new Error('Could not read that image.'));
    };
    img.src = imageUrl;
  });
}

// Helper 5: Draw an image (or crop it to [ymin, xmin, ymax, xmax]) and return JPEG base64
function makeJpegBase64(img, box) {
  var width = img.naturalWidth || img.width || 640;
  var height = img.naturalHeight || img.height || 480;

  var cropX = 0;
  var cropY = 0;
  var cropW = width;
  var cropH = height;

  if (box && box.length === 4) {
    var ymin = Number(box[0]) / 1000;
    var xmin = Number(box[1]) / 1000;
    var ymax = Number(box[2]) / 1000;
    var xmax = Number(box[3]) / 1000;

    if (ymax > ymin && xmax > xmin) {
      // Add 12% padding so nearby parts of an object are never sliced off
      var padY = (ymax - ymin) * 0.12;
      var padX = (xmax - xmin) * 0.12;
      var pYmin = Math.max(0, ymin - padY);
      var pXmin = Math.max(0, xmin - padX);
      var pYmax = Math.min(1, ymax + padY);
      var pXmax = Math.min(1, xmax + padX);
      cropX = Math.floor(pXmin * width);
      cropY = Math.floor(pYmin * height);
      cropW = Math.floor((pXmax - pXmin) * width);
      cropH = Math.floor((pYmax - pYmin) * height);
    }
  }

  if (cropW < 20 || cropH < 20) {
    cropX = 0;
    cropY = 0;
    cropW = width;
    cropH = height;
  }

  var MAX_AI_IMAGE_DIM = 960;
  var maxSide = Math.max(cropW, cropH);
  var scale = maxSide > MAX_AI_IMAGE_DIM ? MAX_AI_IMAGE_DIM / maxSide : 1;
  var outW = Math.max(1, Math.round(cropW * scale));
  var outH = Math.max(1, Math.round(cropH * scale));

  var canvas = document.createElement('canvas');
  canvas.width = outW;
  canvas.height = outH;
  var ctx = canvas.getContext('2d');
  ctx.drawImage(img, cropX, cropY, cropW, cropH, 0, 0, outW, outH);

  var dataUrl = canvas.toDataURL('image/jpeg', 0.8);
  return dataUrl.split(',')[1];
}

// Helper 6: Check photo safety, identify objects (AI-04), and crop to the objects (AI-05)
// What is really in images/sample-everyday-objects.svg: its things, and the same picture as shapes for the Inventors Lab
var SAMPLE_PHOTO = {
  objects: ['blue paper cup', 'pink paper cup', 'yellow rolled sock'],
  shapes: [
    { s: 'poly', points: [[2, 94], [8.5, 61.7], [27.8, 61.7], [34.3, 94]], color: 'blue' },
    { s: 'poly', points: [[38.8, 94], [44.3, 67.9], [62.2, 67.9], [67.7, 94]], color: 'pink' },
    { s: 'ellipse', x: 84.2, y: 85.7, rx: 13.8, ry: 8.3, color: 'yellow' }
  ]
};

async function scanAndCropImage(imageObj) {
  if (!imageObj || !imageObj.previewUrl) {
    return { ok: true, objects: [], croppedBase64: '', mimeType: '' };
  }

  if (imageObj.source === 'sample') {
    return {
      ok: true,
      objects: SAMPLE_PHOTO.objects,
      croppedBase64: '',
      mimeType: ''
    };
  }

  // A photo from the camera or an upload must have gone through the people cover first (people-cover.js)
  if (!imageObj.peopleChecked) {
    return { ok: false, error: 'Hoot could not check this photo for people. Please remove it and add it again!' };
  }

  try {
    var img = await loadHtmlImage(imageObj.previewUrl);
    var fullBase64 = makeJpegBase64(img, null);

    var identifyPrompt =
      'Look carefully at this image for a children offline play website. ' +
      'People in the photo were already covered on the device with plain flat purple patches. The patches are fine and are NOT objects. ' +
      '1) Check if it has personal info (any real uncovered person, human face, human body, or human hand clearly visible, ID cards, phone numbers, addresses, school logos) or unsafe items (weapons, knives, alcohol, chemicals). Sports balls (soccer ball, basketball, football, tennis ball, beach ball, foam ball), toys, dolls, Barbies, fashion dolls, action figures, stuffed animals, and cartoon faces on toys or packaging are NOT real people and are completely SAFE — do NOT reject them. If any real person or unsafe item shows, set "safe" to false. ' +
      '2) List up to 5 foreground everyday household objects, toys, shoes, bottles, cups, books, or craft materials you can clearly see in the photo, using specific short names (like "plastic water bottle", "white sneaker", "red paper cup", "milk bottle", "shoe", "cup"). ' +
      'Casual home lighting, slight angles, or objects near the edge of the photo are completely fine—do NOT reject a normal everyday photo just because lighting is not perfect. ' +
      'Ignore walls, floors, carpets, tables, shadows, and flat purple patches. ' +
      'Only set "uncertain" to true and "objects" to [] if the photo is truly blank, pitch-dark, extremely blurry, or has zero recognizable everyday objects. ' +
      '3) Give one box [ymin, xmin, ymax, xmax] with numbers from 0 to 1000 covering ALL recognized main objects. ' +
      'Reply with ONLY valid JSON: ' +
      '{"safe": true, "uncertain": false, "reason": "", "objects": ["exact item 1", "exact item 2"], "box": [100, 100, 900, 900]}';

    var aiResult = await askKidventureAI(identifyPrompt, '', fullBase64, 'image/jpeg', { temperature: 0 });
    if (!aiResult.ok) {
      return { ok: false, error: aiResult.error };
    }

    var info = aiResult.data;
    if (info && info.safe === false) {
      var reason = info.reason;
      if (!reason) {
        reason = 'Please take a photo of everyday objects without faces, personal info, or unsafe items!';
      }
      return { ok: false, error: reason };
    }

    var vagueNames = /^(unknown|unclear|unrecognizable|object|item|thing|stuff|toy|blur|shadow|background|purple patch|patch)$/i;
    var cleanedObjects = info && Array.isArray(info.objects)
      ? info.objects
          .map(function (obj) { return typeof obj === 'string' ? obj.trim() : ''; })
          .filter(function (obj) { return obj && obj.length >= 2 && !vagueNames.test(obj); })
      : [];

    if (!info || cleanedObjects.length === 0) {
      return {
        ok: false,
        error: 'Hoot could not clearly recognize the objects in that photo. Please try a clearer, well-lit photo!'
      };
    }

    var validBox = Array.isArray(info.box) && info.box.length === 4 &&
      (Number(info.box[2]) - Number(info.box[0]) >= 180) &&
      (Number(info.box[3]) - Number(info.box[1]) >= 180)
      ? info.box
      : null;
    var croppedBase64 = makeJpegBase64(img, validBox);
    return {
      ok: true,
      objects: cleanedObjects,
      croppedBase64: croppedBase64,
      box: validBox,
      mimeType: 'image/jpeg'
    };
  } catch (err) {
    return {
      ok: false,
      error: 'Could not read that picture. Please try uploading a JPG or PNG image!'
    };
  }
}

// Helper 7: Scan and crop 1 to 3 photos and combine all identified objects
async function scanAndCropImages(imagesList) {
  if (!imagesList || imagesList.length === 0) {
    return { ok: true, objects: [], croppedBase64: '', firstBox: null, mimeType: '' };
  }

  var allObjects = [];
  var allImages = [];
  var firstCroppedBase64 = '';
  var firstBox = null;
  var firstMimeType = '';

  for (var i = 0; i < imagesList.length; i++) {
    var result = await scanAndCropImage(imagesList[i]);
    if (!result.ok) {
      return { ok: false, error: result.error };
    }

    if (result.objects) {
      for (var j = 0; j < result.objects.length; j++) {
        if (allObjects.indexOf(result.objects[j]) === -1) {
          allObjects.push(result.objects[j]);
        }
      }
    }

    if (result.croppedBase64 && result.mimeType) {
      allImages.push({ data: result.croppedBase64, mimeType: result.mimeType });
      if (!firstCroppedBase64) {
        firstCroppedBase64 = result.croppedBase64;
        firstBox = result.box || null;
        firstMimeType = result.mimeType;
      }
    }
  }

  return {
    ok: true,
    objects: allObjects,
    images: allImages,
    croppedBase64: firstCroppedBase64,
    firstBox: firstBox,
    mimeType: firstMimeType
  };
}

// Returns clear developmental and difficulty criteria for each Kidventure age group
function getAgeCriteria(ageGroup) {
  if (ageGroup === '9-10') {
    return (
      'Age 9-10 (Clever Builders — Physical + Brain): Combine a real physical skill (precision sliding/tossing, tiptoe balance, steady carry, one-foot hold, or timed setup) ' +
      'WITH a real intellectual challenge (3- to 5-step memory chains, logical deduction, secret rule/pattern cracking, spatial planning, or exact prediction vs. real measurement). ' +
      'Include a meaningful risk-reward choice, limited moves/seconds, and a real penalty for guessing wrong or dropping. NEVER write babyish counting, pointing, or single-step filler.'
    );
  }
  if (ageGroup === '11-12') {
    return (
      'Age 11-12 (Master Solvers — Tough Physical + Strategy): Combine demanding physical coordination (tight target control, eyes-closed spatial recall, one-foot balance or reverse-order handicap, precision engineering/balancing, or speed vs. accuracy trade-offs) ' +
      'WITH multi-step strategy (deduction/bluffing, resource/move limits, tactical blocking, math/distance estimation under pressure, or escalating constraint puzzles). ' +
      'Add a sharp setback when a player misses (lose a point, add a handicap, or shorten the next timer) and make each round clearly tougher than the last.'
    );
  }
  if (ageGroup === '6-12') {
    return (
      'Age 6-12 (Mixed Crew — Active + Clever): Build an exciting physical + brain challenge (precision aim, balance test, sneaky swap memory, secret pattern, or distance/time bet) ' +
      'that younger kids can grasp right away, PLUS a built-in harder rule or stricter limit for older kids (smaller target, fewer tries, one-foot balance, or longer memory sequence) so everyone feels genuinely challenged.'
    );
  }
  return (
    'Age 6-8 (Early Explorers — Active + Thinking): Combine playful physical action (careful balance, gentle precision slide/roll around a blocker, steady carry, or pose hold) ' +
    'WITH a real mini brain challenge (remember a 3-step sequence, spot what changed/moved while eyes were shut, predict before testing, or solve a clue). ' +
    'NEVER write dumb filler like placing two items down and counting to 2. Include a clear win test and miss rule so it feels like a real exciting game.'
  );
}

// ===== Hoot's AI voice =====
// Plays Hoot's lines with the AI voice from api/voice.js. If a clip is slow or fails,
// Hoot falls back to the friendliest voice built into the browser, so the game never waits.
var KIDVENTURE_VOICE_URL = KIDVENTURE_API_URL.replace(/\/generate$/, '/voice');
var HOOT_VOICE_WAIT_MS = 15000;
// Google only allows a few voice clips per minute and per day, so we ask for them carefully
var HOOT_VOICE_AHEAD = 6;                      // how many of the next lines to get ready early
var HOOT_VOICE_AT_ONCE = 3;                    // how many of those to download at the same time
var HOOT_VOICE_TRIES = 3;                      // tries for each clip when Google is busy
var HOOT_VOICE_REQUEST_MS = 30000;             // give up on one download after this long
var HOOT_VOICE_LONG_PAUSE_MS = 10 * 60 * 1000; // the daily limit is used up: check again after this long
var HOOT_VOICE_MAX_SILENCE_MS = 5000;          // Leda is paused for longer than this: use the browser voice right away
var HOOT_VOICE_CACHE = 'kidventure-hoot-voice-v2'; // change v2 if Hoot's voice, style or model changes
var HOOT_VOICE_CACHE_MAX = 300;

// Hoot's fixed show lines (no AI needed, so they need no signature).
// Keep these exactly the same as FIXED_LINES in lib/voice-signing.js.
var HOOT_FIXED_LINES = {
  // after each step of the setup and the practice round
  stepPraise: [
    'Great job!',
    'Nice moves! You\'ve got it!',
    'Wow, look at you go!',
    'Super! Keep it up!'
  ],
  whoPlays: [
    'Who\'s playing today? Just you, or a whole group of friends?',
    'Hoo-hoo! Who\'s ready to play? Pick your players and your animals!'
  ],
  getReady: [
    'Let\'s get ready to play! Owl Eyes on me!',
    'Hoo-hoo! Welcome to the show! Are you ready? Let\'s go!',
    'Lights, camera, play time! Owl Eyes on me!',
    'Yay, you\'re here! Let\'s get this game started!'
  ],
  yourTurn: [
    '{player}, it\'s your turn! Hoo-hoo, ready? Yalla!',
    'Ooh, {player}, you\'re up! Show me what you\'ve got!',
    'Next up... {player}! Let\'s go, go, go!',
    '{player}, this turn is all yours! Yalla!',
    'Drum roll, please... it\'s {player}\'s turn!',
    'Hoo-hoo! {player}, your moment to shine!',
    'Ready, steady... go, {player}!',
    'All eyes on {player}! You can do it!'
  ],
  didYou: 'Did {player} do it? Tap a button to tell me!',
  point: [
    'Wing high-five! That\'s a point for {player}!',
    'Hoo-ray! {player} hops closer to the trophy!',
    'Amazing, {player}! One more point for you!',
    'Wow, wow, wow! Super job, {player}!',
    'Yes! {player} climbs up one more step!',
    'Fantastic, {player}! Up, up you go!',
    'Hoo-hoo! Brilliant move, {player}!',
    'You nailed it, {player}! One more point!'
  ],
  miss: [
    'Oops! That\'s okay. Owls always try again!',
    'So close! You\'ll get it next time!',
    'Aww, almost! Every try makes you better!',
    'No worries! Even owls need a few tries!',
    'Not this time, but you\'re getting closer!',
    'Whoopsie! Shake it off and try again!',
    'That was a brave try! Next time for sure!',
    'Hmm, almost had it! Keep going!'
  ],
  winner: [
    'We have a winner! Hoo-hoo-hooray for {player}!',
    'Trophy time! {player} wins the game! Hoo-ray!',
    'Yay! {player} made it to the top! What a champion!',
    'Hip, hip, hooray! {player} wins! Wing high-fives for everyone!',
    'Confetti time! {player} is the winner!'
  ],
  practice: [
    'Let\'s try it once together! It\'s just practice, so no points yet!',
    'Practice round! Let\'s try it together first. No points yet!',
    'First, a little practice! Watch and try it with me!'
  ],
  practiceDone: [
    'Great practice! Now let\'s play for real! Yalla!',
    'You\'ve got it! Now it\'s time for the real game!',
    'Practice done! Let\'s play for points! Yalla!'
  ],
  timeUp: [
    'Ding, ding! Time\'s up! No point this time. Tap Missed It!',
    'Time\'s up! So close! Tap Missed It, and try again next time!',
    'Whoa, time\'s up! No point this turn. Tap Missed It!',
    'Beep, beep! Time\'s up! Tap Missed It, and get ready for another try!'
  ],
  photoLast: ['One more thing from your photo! Put it on the floor. That is your start spot!'],
  pointRule: ['Do it before the time runs out, and you get 1 point!'],
  goPlay: [
    'Go play with your real things! Then tap a button to tell me how it went!',
    'Time to play for real! Come back and tap to tell me what happened!',
    'Off you go! Play with your things, then tap a button for me!',
    'Your turn to play for real! Tap a button when you\'re done!',
    'Go, go, go! Play it for real, then tell me how it went!',
    'Put the screen down and play! I\'ll wait right here!'
  ],
  streak2: [
    'Two in a row, {player}! You\'re on a roll!',
    'Ooh, two points in a row! Keep it up, {player}!',
    'Double point streak! Look at {player} go!',
    '{player} is on fire! Two in a row!'
  ],
  streak3: [
    'Three in a row! {player} is unstoppable!',
    'Wow! A super streak for {player}!',
    'Rainbow streak! {player} keeps on winning points!',
    'Hoo-hoo! {player} can\'t be stopped!'
  ],
  shieldGet: [
    'Three in a row! {player} gets a streak shield!',
    'Super streak! {player} earns a shiny shield!'
  ],
  shieldSave: [
    'Phew! The streak shield keeps {player} safe this time!',
    'Shield power! {player} stays right where they are!'
  ],
  slide: [
    'Whoops! {player} slides down one step. You can climb back up!',
    'Wheee! Down one step, {player}. Let\'s climb again!',
    'Uh-oh, a little slide for {player}! Try again next turn!'
  ],
  modeEasy: [
    'Easy mode! Nice and relaxed. Let\'s have fun!',
    'We\'re playing easy mode! Take your time and enjoy!'
  ],
  modeMedium: [
    'Medium mode! A little tricky, but you can do it!',
    'We\'re playing medium mode! Ready for a challenge?'
  ],
  modeHard: [
    'Hard mode! Ooh, brave explorers! If you miss, you slide down a step!',
    'Hard mode, wow! Miss a turn and you slide down. Be careful!'
  ],
  yay: [
    'Yaaay! Hooray!',
    'Yay, yay, yay!',
    'Woo-hoo! Yaaay!'
  ],
  awards: [
    'Award time! Everybody gets a badge today!',
    'And now, the awards! Everyone was amazing!',
    'Badge time! Let\'s cheer for every player!'
  ],
  // the same moment when one child plays alone (no "everyone")
  awardsSolo: [
    'Award time! You earned a badge today!',
    'And now, your award! You were amazing!',
    'Badge time! Let\'s cheer for you!'
  ],
  tryNext: [
    'Want a new game with the same things? Tap Try This Next!',
    'I have another idea for your things! Tap Try This Next!'
  ],
  riskOn1: [
    'Ooh, brave dare! Get it right for two big points, or miss and lose one!'
  ],
  riskOn2: [
    'Whoa, super dare! Get it right for two big points, or miss and drop two!'
  ],
  riskOn3: [
    'Mega dare! Get it right for two big points, or miss and drop back down!'
  ],
  riskOff: [
    'Safe mode is back! Get it right for one point!'
  ],
  bonusTwists: [
    'Bonus twist! Use only one hand for your whole turn!',
    'Bonus twist! Swap hands! Use your other hand this time!',
    'Bonus twist! Hum a happy song for your whole turn!',
    'Bonus twist! Flap your wings like Hoot three times before you go!',
    'Bonus twist! Stand on your tiptoes for your whole turn!',
    'Bonus twist! Count down from five out loud before you go!',
    'Bonus twist! Freeze like a statue for three seconds after your move!',
    'Bonus twist! Say your plan out loud first, then try it!',
    'Bonus twist! Take one big step back from your spot!',
    'Bonus twist! Close your eyes for three seconds, then make your move!',
    'Bonus twist! Stand on one foot for your whole turn!',
    'Bonus twist! Try to finish in half the time!',
    'Bonus twist! Look away for five seconds, then try from memory!',
    'Bonus twist! Guess out loud how many seconds it will take first!',
    'Bonus twist! Play this whole turn super quiet, with no words!',
    'Bonus twist! Now do one move backwards at the end!',
    'Bonus twist! Move in slow motion, then hold still for three seconds!',
    'Bonus twist! Guess your time first, then try to beat your guess!',
    'Bonus twist! Look for four seconds, close your eyes, and give it a try!',
    'Bonus twist! Finish in two fewer tries or touches than before!',
    'Bonus twist! Play the steps backwards, from last to first!',
    'Bonus twist! Try it ten seconds faster, without wobbling!',
    'Bonus twist! Big kids take one giant step back; little kids take one baby step back!',
    'Bonus twist! Call out your guess first. You only score if you get close!',
    'Bonus twist! Zero wobbles! If it falls twice, start the step again!',
    'Bonus twist! Say the steps backwards before you start!',
    'Bonus twist! Do your whole move up on your tiptoes!'
  ]
};
// Backup warm-up wiggles, used when the AI's own warm-ups are missing (every show uses a different one)
// Hoot's short lines in the Young Inventors Lab (fixed, so they need no signature).
// Keep these in FIXED_LINES in lib/voice-signing.js too.
var HOOT_LAB_LINES = {
  labBack: ['Welcome back, inventor! Let\'s keep going.'],
  labNextTeam: ['Next team, your turn to sketch!'],
  labFirstDone: ['One team is finished! Keep building!'],
  labBothDone: ['Both teams are done! Time for the battle test!'],
  labHello: ['Hoo-hoo! A new client needs you, inventor!', 'Ding dong! Someone needs a clever inventor!'],
  labMaterials: ['Flip your secret materials!', 'Real inventors build with what they have.'],
  labPlan: ['Draw it before you build it!', 'Sketch your idea first. Arrows show your thinking!'],
  labBuild: ['Build time, inventor! Have fun!', 'Let\'s build! Take your time.'],
  labHalfway: ['Halfway there! Try one quick test.', 'Halfway! Tests find weak spots.'],
  labTimeUp: ['Time\'s up! Let\'s test it!'],
  labTest: ['Test time! Try it 5 times.', 'Let\'s test it! 5 tries.'],
  labWorked: ['It worked! Hoo-hoo!', 'Yes! Great try!', 'Wow, it held!'],
  labMissed: ['Oops! Now you know the weak spot.', 'That\'s okay! Inventors learn from this.', 'Hmm! What could make it stronger?'],
  labTarget: ['You hit the target! Amazing!'],
  labFixIt: ['Fix the weak spot, then test again!'],
  labShow: ['Show me your invention!'],
  labDrumroll: ['Drumroll, please!'],
  labTwist: ['Twist card! Can your invention handle it?'],
  labDone: ['Mission complete! You did it!', 'Hoo-hoo! Your client is so happy!'],
  labBadge: ['New badge! Way to go!'],
  labRankUp: ['You ranked up, inventor!'],
  labBattle: ['Two teams, one mission. Ready, set, build!'],
  labBattleEnd: ['What a battle! Give the winners a big cheer!', 'And the trophy goes to... the winners! Hoo-ray!'],
  labBattleRace: ['Ready, set, build! Who will finish first?'],
  labBattleTest: ['Battle test! Take turns, 5 tries each.']
};

var HOOT_WARMUPS = [
  { say: 'Warm-up time! Stand up and flap your wings with me! One, two, three!', praise: 'Super wiggling! Now we\'re all warmed up!' },
  { say: 'Warm-up time! Wiggle your fingers like happy little worms!', praise: 'Wiggly-wonderful!' },
  { say: 'Warm-up time! Stretch up tall like a giraffe, then curl up small like a mouse!', praise: 'Big and small, you did it all!' },
  { say: 'Warm-up time! March in place like a band. Left, right, left, right!', praise: 'What a super parade!' },
  { say: 'Warm-up time! Spin your arms like a windmill, round and round!', praise: 'Whoosh! Great spinning!' },
  { say: 'Warm-up time! Tiptoe in place like a sneaky owl. Shh!', praise: 'So sneaky! I didn\'t hear a thing!' },
  { say: 'Warm-up time! Shake your hands, shake your feet, shake your whole body!', praise: 'Shake-tastic! You\'re ready!' }
];
// Hoot's lines in Arabic (same keys as HOOT_FIXED_LINES). {player} always starts a sentence
// or follows a separate word, so it reads well with every name.
var HOOT_FIXED_LINES_AR = {
  stepPraise: [
    'عمل رائع!',
    'حركات جميلة! أحسنتم!',
    'واو! رائع جدًا!'
  ],
  whoPlays: [
    'مَن سيلعب اليوم؟ أنت وحدك، أم مع مجموعة من الأصدقاء؟',
    'هوو هوو! مَن مستعد للعب؟ اختاروا اللاعبين والحيوانات!'
  ],
  getReady: [
    'هيا نستعد للعب! عيون البومة عليّ!',
    'هوو هوو! أهلًا بكم في العرض! هل أنتم مستعدون؟ هيا بنا!',
    'أضواء، كاميرا، وقت اللعب!',
    'رائع، أنتم هنا! لنبدأ اللعبة!'
  ],
  yourTurn: [
    '{player}، جاء دورك! هوو هوو، مستعد؟ يلا!',
    '{player}، دورك الآن! أرنا ما لديك!',
    'التالي هو... {player}! هيا، هيا، هيا!',
    '{player}، هذا الدور كله لك! يلا!',
    'قرع الطبول من فضلكم... إنه دور {player}!',
    'كل العيون على {player}! تستطيع فعلها!'
  ],
  didYou: 'هل نجح {player}؟ اضغط زرًا وأخبرني!',
  point: [
    '{player} يحصل على نقطة! كفّ عالٍ بالجناح!',
    'هوراي! {player} يقترب من الكأس!',
    '{player}، رائع! نقطة أخرى لك!',
    'واو، واو، واو! {player}، عمل رائع!',
    'نعم! {player} يصعد خطوة أخرى!',
    '{player}، مذهل! إلى الأعلى!'
  ],
  miss: [
    'أوبس! لا بأس. البوم يحاول دائمًا من جديد!',
    'كدت تنجح! في المرة القادمة بالتأكيد!',
    'تقريبًا! كل محاولة تجعلك أفضل!',
    'لا تقلق! حتى البوم يحتاج إلى عدة محاولات!',
    'ليس هذه المرة، لكنك تقترب!',
    'كانت محاولة شجاعة! استمر!'
  ],
  winner: [
    '{player} هو الفائز! هوو هوو هوراي!',
    'وقت الكأس! {player} يفوز باللعبة!',
    'ياي! {player} وصل إلى القمة! يا له من بطل!',
    'هيب هيب هوراي! {player} يفوز!'
  ],
  practice: [
    'لنجرّبها معًا مرة واحدة! إنها مجرد تجربة، لا نقاط بعد!',
    'جولة تدريب! لنجرّب معًا أولًا، بلا نقاط!'
  ],
  practiceDone: [
    'تدريب رائع! الآن لنلعب بجد! يلا!',
    'فهمتها! حان وقت اللعبة الحقيقية!'
  ],
  timeUp: [
    'دينغ دينغ! انتهى الوقت! لا نقطة هذه المرة. حاول في الدور القادم!',
    'انتهى الوقت! كدت تنجح! حاول مرة أخرى في الدور القادم!',
    'بيب بيب! انتهى الوقت! استعد لمحاولة جديدة!'
  ],
  photoLast: ['بقي شيء من صورتك! ضعه على الأرض. هنا تبدأ!'],
  pointRule: ['افعلها قبل انتهاء الوقت لتحصل على نقطة!'],
  goPlay: [
    'اذهب والعب بأغراضك الحقيقية! ثم اضغط زرًا وأخبرني!',
    'حان وقت اللعب الحقيقي! عُد واضغط زرًا لتخبرني!',
    'ضع الشاشة جانبًا والعب! سأنتظرك هنا!',
    'هيا، هيا! العبها بجد، ثم أخبرني كيف جرت!'
  ],
  streak2: [
    '{player}، نقطتان متتاليتان! أنت رائع!',
    '{player} مشتعل! نقطتان على التوالي!',
    'سلسلة مزدوجة! انظروا إلى {player}!'
  ],
  streak3: [
    'ثلاث نقاط متتالية! لا أحد يوقف {player}!',
    'واو! {player} في سلسلة خارقة!',
    'سلسلة قوس قزح! {player} يواصل الفوز!'
  ],
  shieldGet: [
    'ثلاث على التوالي! {player} يحصل على درع السلسلة!',
    'سلسلة خارقة! {player} يربح درعًا لامعًا!'
  ],
  shieldSave: [
    'فيو! درع السلسلة يحمي {player} هذه المرة!',
    'قوة الدرع! {player} يبقى في مكانه!'
  ],
  slide: [
    'أوبس! {player} ينزلق خطوة إلى الأسفل. تستطيع الصعود من جديد!',
    '{player} ينزل خطوة. لنصعد من جديد!',
    'انزلاقة صغيرة! {player}، حاول في الدور القادم!'
  ],
  modeEasy: [
    'المستوى السهل! بهدوء ومرح. لنستمتع!',
    'نلعب المستوى السهل! خذوا وقتكم واستمتعوا!'
  ],
  modeMedium: [
    'المستوى المتوسط! صعب قليلًا، لكنكم تستطيعون!',
    'نلعب المستوى المتوسط! مستعدون للتحدي؟'
  ],
  modeHard: [
    'المستوى الصعب! يا لكم من أبطال شجعان! إذا أخطأت، تنزل خطوة!',
    'المستوى الصعب، واو! مَن يخطئ ينزل خطوة. انتبهوا!'
  ],
  yay: [
    'يااااي! هوراي!',
    'ياي، ياي، ياي!',
    'ووهوو! يااااي!'
  ],
  awards: [
    'وقت الجوائز! كل واحد يحصل على شارة اليوم!',
    'والآن، الجوائز! الجميع كانوا رائعين!'
  ],
  awardsSolo: [
    'وقت الجوائز! لقد ربحت شارة اليوم!',
    'والآن، جائزتك! كنت رائعًا!',
    'وقت الشارات! لنصفق لك!'
  ],
  tryNext: [
    'هل تريد لعبة جديدة بنفس الأغراض؟ اضغط جرّب التالية!',
    'عندي فكرة أخرى لأغراضك! اضغط جرّب التالية!'
  ]
};
var HOOT_WARMUPS_AR = [
  { say: 'وقت الإحماء! قف ورفرف بجناحيك معي! واحد، اثنان، ثلاثة!', praise: 'تحريك رائع! الآن نحن مستعدون!' },
  { say: 'وقت الإحماء! حرّك أصابعك مثل ديدان سعيدة!', praise: 'رائع جدًا!' },
  { say: 'وقت الإحماء! تمدّد عاليًا مثل الزرافة، ثم انكمش صغيرًا مثل الفأر!', praise: 'كبير وصغير، أحسنت!' },
  { say: 'وقت الإحماء! سِر في مكانك مثل الفرقة. يمين، يسار، يمين، يسار!', praise: 'يا له من استعراض رائع!' },
  { say: 'وقت الإحماء! لفّ ذراعيك مثل طاحونة الهواء!', praise: 'ووش! دوران رائع!' },
  { say: 'وقت الإحماء! امشِ على أطراف أصابعك مثل بومة متسللة. شششش!', praise: 'متسلل جدًا! لم أسمع شيئًا!' },
  { say: 'وقت الإحماء! هزّ يديك، هزّ قدميك، هزّ جسمك كله!', praise: 'هزّ رائع! أنت مستعد!' }
];

// Kind names Hoot uses for one player (a different one each turn) and for a whole group
var HOOT_SOLO_NAMES = ['Superstar', 'Champ', 'Little Explorer', 'Smarty', 'Sunshine', 'Rockstar', 'Buddy', 'Brave Builder', 'Clever Cookie', 'Shooting Star'];
var HOOT_GROUP_NAMES = ['Explorers', 'Friends', 'Superstars', 'Champs'];
var HOOT_SOLO_NAMES_AR = ['بطلنا', 'نجمنا', 'مستكشفنا الصغير', 'عبقرينا', 'شمسنا', 'صديقنا', 'فناننا', 'بانينا الشجاع', 'نجمتنا', 'بطلتنا'];
var HOOT_GROUP_NAMES_AR = ['أبطالنا', 'أصدقائي', 'نجومنا', 'مستكشفينا'];
var HOOT_PLAYER_NAMES_AR = ['اللاعب 1', 'اللاعب 2', 'اللاعب 3', 'اللاعب 4', 'اللاعب 5', 'اللاعب 6', 'اللاعب 7', 'اللاعب 8', 'الفريق 1', 'الفريق 2', 'الفريق 3', 'الفريق 4'];
// The only names that can replace {player} (nicknames are never sent).
// Keep this exactly the same as PLAYER_LABELS in lib/voice-signing.js.
var HOOT_PLAYER_LABELS = ['Player 1', 'Player 2', 'Player 3', 'Player 4', 'Player 5', 'Player 6', 'Player 7', 'Player 8',
  'Team 1', 'Team 2', 'Team 3', 'Team 4'].concat(HOOT_SOLO_NAMES, HOOT_GROUP_NAMES, HOOT_PLAYER_NAMES_AR, HOOT_SOLO_NAMES_AR, HOOT_GROUP_NAMES_AR);

// Hoot always uses the Leda voice (matches HOOT_VOICES in lib/voice-signing.js)
var hootVoiceChoice = 'Leda';
try { localStorage.removeItem('kidventure-hoot-voice'); } catch (err) {}

var hootVoiceClips = {};       // spoken text -> Promise of an audio URL ('' if it failed)
var hootVoicePlayId = 0;       // goes up every time we stop, so old playback ends quietly
var hootVoiceAudio = null;     // one shared <audio> element (Safari likes this best)
var hootVoiceFinish = null;    // ends the line that is playing right now

// Browser voices that sound the most natural and kid-friendly, best first
var FRIENDLY_BROWSER_VOICES = [/Ana.*Natural/i, /Jenny.*Natural/i, /Aria.*Natural/i, /Natural/i, /Google US English/i, /Samantha/i, /Google UK English Female/i, /Karen|Moira|Tessa|Serena|Zira/i];

function isHootFixedLine(text) {
  var set = hootLineSet();
  var keys = Object.keys(set);
  for (var i = 0; i < keys.length; i++) {
    var line = set[keys[i]];
    if (line === text || (Array.isArray(line) && line.indexOf(text) !== -1)) return true;
  }
  for (var labKey in HOOT_LAB_LINES) {
    if (HOOT_LAB_LINES[labKey].indexOf(text) !== -1) return true;
  }
  // Hoot's Big Lab (lab-hq-lines.js), when that page has it
  var warmups = hootWarmups();
  for (var w = 0; w < warmups.length; w++) {
    if (warmups[w].say === text || warmups[w].praise === text) return true;
  }
  return false;
}

// Some of Hoot's lines come in many versions, so the show doesn't repeat itself.
// They work like a shuffled bag: every version is used once before any comes back,
// and the same one never plays twice in a row. The next one is known ahead of time,
// so its voice clip can download early.
var hootBags = {};

function hootBagPeek(key, list) {
  var bag = hootBags[key];
  if (!bag || bag.list !== list) bag = hootBags[key] = { list: list, queue: [], last: null };
  if (!bag.queue.length) {
    var fresh = list.slice();
    for (var i = fresh.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var keep = fresh[i]; fresh[i] = fresh[j]; fresh[j] = keep;
    }
    if (fresh.length > 1 && fresh[0] === bag.last) fresh.push(fresh.shift());
    bag.queue = fresh;
  }
  return bag.queue[0];
}

function hootBagNext(key, list) {
  var now = hootBagPeek(key, list);
  hootBags[key].queue.shift();
  hootBags[key].last = now;
  return now;
}

// Like hootBagNext, but if Leda's recording of the next line isn't here yet, Hoot says another version
// that is ready, so the voice starts right away. The missing one stays next in the bag and downloads meanwhile.
function hootReadyLineNext(key, list) {
  var now = hootBagPeek(key, list);
  if (list.length < 2 || isHootClipReady(now)) return hootBagNext(key, list);
  var bag = hootBags[key];
  var ready = list.filter(function (line) { return line !== now && line !== bag.last && isHootClipReady(line); });
  if (!ready.length && bag.last && isHootClipReady(bag.last)) ready = [bag.last]; // the same one again is better than another voice
  if (!ready.length) return hootBagNext(key, list);
  var pick = ready[Math.floor(Math.random() * ready.length)];
  bag.queue = bag.queue.filter(function (line) { return line !== pick; });
  bag.last = pick;
  loadHootClip(now, '', hootLastPlayer);
  return pick;
}

function peekHootLine(key) {
  var line = hootLineSet()[key];
  return Array.isArray(line) ? hootBagPeek('line-' + key, line) : line;
}

// The line to say now; a different one is lined up for next time
function nextHootLine(key) {
  var line = hootLineSet()[key];
  return Array.isArray(line) ? hootReadyLineNext('line-' + key, line) : line;
}

// A kind name for one player, or for everyone together.
// Only the first 3 solo names are used: every name needs its own recording of every line, and Google limits those.
function soloNames() { return (hootLanguage === 'ar' ? HOOT_SOLO_NAMES_AR : HOOT_SOLO_NAMES).slice(0, 3); }
function groupNames() { return hootLanguage === 'ar' ? HOOT_GROUP_NAMES_AR : HOOT_GROUP_NAMES; }
function peekSoloName() { return hootBagPeek('solo-' + hootLanguage, soloNames()); }
function nextSoloName() { return hootBagNext('solo-' + hootLanguage, soloNames()); }
function peekGroupName() { return hootBagPeek('group-' + hootLanguage, groupNames()); }
function nextGroupName() { return hootBagNext('group-' + hootLanguage, groupNames()); }

// Hoot speaks English or Arabic ('en' or 'ar')
var hootLanguage = (function () {
  try {
    return localStorage.getItem('kidventure-hoot-lang') === 'ar' ? 'ar' : 'en';
  } catch (err) {
    return 'en';
  }
})();

function setHootLanguage(lang) {
  hootLanguage = lang === 'ar' ? 'ar' : 'en';
  try { localStorage.setItem('kidventure-hoot-lang', hootLanguage); } catch (err) {}
}

// Which set of lines and warm-ups Hoot uses
function hootLineSet() {
  return hootLanguage === 'ar' ? HOOT_FIXED_LINES_AR : HOOT_FIXED_LINES;
}

function hootWarmups() {
  return hootLanguage === 'ar' ? HOOT_WARMUPS_AR : HOOT_WARMUPS;
}

// Puts "Player 1" ... "Player 8" or "Superstar" where {player} is written
function fillHootPlayer(text, playerLabel) {
  var label = HOOT_PLAYER_LABELS.indexOf(playerLabel) !== -1 ? playerLabel : soloNames()[0];
  return String(text || '').replace(/\{player\}/g, label);
}

// How fast Hoot talks (1 = normal). A bit slower is easier for young kids to follow.
var HOOT_TALK_SPEED = 0.88;

function getHootAudioElement() {
  if (!hootVoiceAudio) {
    hootVoiceAudio = new Audio();
    hootVoiceAudio.preload = 'auto';
  }
  return hootVoiceAudio;
}

// ----- Which clips are already here (in this page, or saved in this browser) -----
var hootReadyClips = {};             // clipKey -> true
var hootSavedKeys = {};              // the ones saved in this browser
function isSavedHootKey(key) { return hootSavedKeys[key] === true; }
var hootLastPlayer = 'Superstar';    // the player Hoot is talking to now

function isHootClipReady(text) {
  return hootReadyClips[hootVoiceChoice + '|' + fillHootPlayer(text, hootLastPlayer)] === true;
}

(async function findSavedHootClips() {
  try {
    if (!('caches' in window)) return;
    caches.delete('kidventure-hoot-voice-v1'); // the older clips started with a short silence
    var start = '/saved-hoot-voice/';
    (await (await caches.open(HOOT_VOICE_CACHE)).keys()).forEach(function (request) {
      var path = new URL(request.url).pathname;
      if (path.indexOf(start) === 0) { var key = decodeURIComponent(path.slice(start.length)); hootReadyClips[key] = hootSavedKeys[key] = true; }
    });
  } catch (err) {}
})();

// Fetches ready-made lines the server already has saved, quietly in the background.
// It never asks Google for a new recording, so it doesn't use up the limit.
async function warmHootLines(lines) {
  for (var i = 0; i < lines.length; i++) {
    var text = lines[i], player = hootLastPlayer;
    if (!text || !isHootFixedLine(text) || isHootClipReady(text)) continue;
    var spoken = fillHootPlayer(text, player);
    var blob = await askForSavedHootClip({ text: text, token: '', player: player, voice: hootVoiceChoice });
    if (blob) {
      await saveHootClip(hootVoiceChoice + '|' + spoken, blob);
      hootReadyClips[hootVoiceChoice + '|' + spoken] = true;
    }
  }
}

// Downloads (once) the AI voice clip for one line
function loadHootClip(text, token, playerLabel) {
  if (!text || (!token && !isHootFixedLine(text))) {
    return Promise.resolve('');
  }
  var spoken = fillHootPlayer(text, playerLabel);
  var voice = hootVoiceChoice;
  var clipKey = voice + '|' + spoken; // the same line in another voice is a different clip
  if (hootVoiceClips[clipKey]) {
    return hootVoiceClips[clipKey];
  }

  hootVoiceClips[clipKey] = (async function () {
    var fixed = isHootFixedLine(text);
    try {
      var blob = fixed ? await readSavedHootClip(clipKey) : null;
      if (!blob) {
        blob = await requestHootClip({ text: text, token: token || '', player: playerLabel || 'Superstar', voice: voice });
        if (blob && fixed) saveHootClip(clipKey, blob);
      }
      return blob ? URL.createObjectURL(blob) : '';
    } catch (err) {
      console.warn('[voice] Leda clip request failed — falling back to browser voice:', err && err.message ? err.message : err);
      return '';
    }
  })();

  // Let a failed clip be tried again later
  var thisClip = hootVoiceClips[clipKey];
  thisClip.then(function (url) {
    if (url) hootReadyClips[clipKey] = true;
    else if (hootVoiceClips[clipKey] === thisClip) { delete hootVoiceClips[clipKey]; delete hootReadyClips[clipKey]; }
  });
  return thisClip;
}

// ----- Asking the server for a clip, and trying again when Google is busy -----
var hootVoicePausedUntil = 0; // Google said "too many": no new requests before this time
var hootVoiceLimitHits = 0;   // how many times in a row Google said "too many"

function hootWait(ms) {
  return new Promise(function (resolve) { setTimeout(resolve, ms); });
}

async function askForSavedHootClip(body) {
  try {
    var accessToken = typeof getAccessToken === 'function' ? await getAccessToken() : '';
    if (!accessToken) return null;
    var response = await fetch(KIDVENTURE_VOICE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + accessToken },
      body: JSON.stringify(Object.assign({ savedOnly: true }, body))
    });
    var type = response.headers.get('Content-Type') || '';
    return response.ok && type.indexOf('audio/') === 0 ? await response.blob() : null;
  } catch (err) {
    return null;
  }
}

// Returns the audio, or null if Leda can't say this line right now
async function requestHootClip(body) {
  // Leda is resting, but the server may already have this fixed line saved
  if (hootVoicePausedUntil > Date.now() && isHootFixedLine(body.text)) {
    var savedClip = await askForSavedHootClip(body);
    if (savedClip) return savedClip;
  }
  for (var attempt = 1; attempt <= HOOT_VOICE_TRIES; attempt++) {
    // Wait for a short pause to end; don't wait for a long one
    while (hootVoicePausedUntil > Date.now()) {
      if (hootVoicePausedUntil - Date.now() > 60000) return null;
      await hootWait(hootVoicePausedUntil - Date.now() + Math.random() * 400);
    }

    var accessToken = typeof getAccessToken === 'function' ? await getAccessToken() : '';
    if (!accessToken) return null;

    var status = 0;
    var problem = {};
    var controller = typeof AbortController === 'function' ? new AbortController() : null;
    var timer = controller ? setTimeout(function (c) { c.abort(); }, HOOT_VOICE_REQUEST_MS, controller) : null;
    try {
      var response = await fetch(KIDVENTURE_VOICE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + accessToken },
        body: JSON.stringify(body),
        signal: controller ? controller.signal : undefined
      });
      status = response.status;
      var type = response.headers.get('Content-Type') || '';
      if (response.ok && type.indexOf('audio/') === 0) {
        var blob = await response.blob();
        hootVoiceLimitHits = 0;
        return blob;
      }
      problem = (await response.json().catch(function () { return null; })) || {};
    } catch (err) {
      problem = { reason: err && err.name === 'AbortError' ? 'too-slow' : 'network' };
    } finally {
      clearTimeout(timer);
    }

    console.warn('[voice] Leda clip unavailable (status ' + status + ', reason: ' + (problem.reason || problem.error || 'unknown') +
      (problem.googleStatus ? ', Google said ' + problem.googleStatus : '') + '), try ' + attempt + ' of ' + HOOT_VOICE_TRIES + '.');

    if (status === 429) {
      hootVoiceLimitHits = hootVoiceLimitHits + 1;
      // Wait as long as Google asks. If it doesn't say, or says no again, wait longer each time
      var askedWait = Number(problem.retryAfterMs) || 0;
      var ourWait = askedWait && hootVoiceLimitHits === 1 ? 0 : 10000 * Math.pow(2, hootVoiceLimitHits - 1);
      var pause = problem.reason === 'daily-limit' ? HOOT_VOICE_LONG_PAUSE_MS
        : Math.min(HOOT_VOICE_LONG_PAUSE_MS, Math.max(askedWait, ourWait));
      hootVoicePausedUntil = Math.max(hootVoicePausedUntil, Date.now() + pause);
    } else if (problem.reason === 'busy' || problem.reason === 'network' || status === 500 || status === 504) {
      if (attempt < HOOT_VOICE_TRIES) await hootWait(attempt * 1000);
    } else {
      return null; // logged out, not allowed, not set up or too slow: asking again won't help
    }
  }
  return null;
}

// Waits for a clip, but never leaves the kids in silence for long ('' = use the browser voice)
function waitForHootClip(clip, maybeSaved, maxWait) {
  return new Promise(function (resolve) {
    var startedAt = Date.now();
    var timer = setInterval(function () {
      var waited = Date.now() - startedAt;
      var resting = hootVoicePausedUntil - Date.now() > HOOT_VOICE_MAX_SILENCE_MS;
      if (waited >= (maxWait || HOOT_VOICE_WAIT_MS) || (resting && (!maybeSaved || waited > 3000))) finish('');
    }, 200);
    function finish(url) {
      clearInterval(timer);
      resolve(url);
    }
    clip.then(finish);
  });
}

// ----- Hoot's fixed lines are saved in this browser, so they don't use up Google's limit again -----
// Only our own ready-made lines are saved, never lines made for a child's game.
function hootClipAddress(clipKey) {
  return window.location.origin + '/saved-hoot-voice/' + encodeURIComponent(clipKey);
}

async function readSavedHootClip(clipKey) {
  try {
    if (!('caches' in window)) return null;
    var saved = await (await caches.open(HOOT_VOICE_CACHE)).match(hootClipAddress(clipKey));
    return saved ? await saved.blob() : null;
  } catch (err) {
    return null;
  }
}

async function saveHootClip(clipKey, blob) {
  try {
    if (!('caches' in window)) return;
    var cache = await caches.open(HOOT_VOICE_CACHE);
    await cache.put(hootClipAddress(clipKey), new Response(blob, { headers: { 'Content-Type': blob.type || 'audio/wav' } }));
    hootSavedKeys[clipKey] = true;
    var saved = await cache.keys();
    for (var i = 0; i < saved.length - HOOT_VOICE_CACHE_MAX; i++) await cache.delete(saved[i]); // the oldest go first
  } catch (err) {}
}

// ----- Getting the next few lines ready -----
var hootVoiceAhead = [];    // the lines still to come, in the order Hoot says them
var hootVoiceAheadBusy = 0; // how many of them are downloading now

// items: [{ text, token, player }] in the order Hoot will say them.
// Only the next few are downloaded; the rest follow as Hoot gets to them.
function preloadHootVoice(items) {
  if (!Array.isArray(items) || !items.length) return;
  if (items[0].player) hootLastPlayer = items[0].player;
  if (hootGameVoice === 'browser') { hootVoiceAhead = []; return; } // Leda isn't used in this game
  hootVoiceAhead = items.map(function (item) {
    return { text: item.text, token: item.token, player: item.player, spoken: fillHootPlayer(item.text, item.player), asked: false };
  });
  loadNextHootClips();
}

function loadNextHootClips() {
  for (var i = 0; i < hootVoiceAhead.length && i < HOOT_VOICE_AHEAD && hootVoiceAheadBusy < HOOT_VOICE_AT_ONCE; i++) {
    var item = hootVoiceAhead[i];
    if (item.asked) continue;
    item.asked = true;
    hootVoiceAheadBusy = hootVoiceAheadBusy + 1;
    loadHootClip(item.text, item.token, item.player).then(function () {
      hootVoiceAheadBusy = hootVoiceAheadBusy - 1;
      loadNextHootClips();
    });
  }
}

// Hoot got to this line: forget it and any skipped lines before it, and load the ones that come next
function hootLineReached(spoken) {
  for (var i = 0; i < hootVoiceAhead.length; i++) {
    if (hootVoiceAhead[i].spoken === spoken) {
      hootVoiceAhead = hootVoiceAhead.slice(i + 1);
      break;
    }
  }
  loadNextHootClips();
}

function pickFriendlyBrowserVoice() {
  if (!('speechSynthesis' in window)) return null;
  var wanted = hootLanguage === 'ar' ? /^ar/i : /^en/i;
  var voices = window.speechSynthesis.getVoices().filter(function (v) { return wanted.test(v.lang); });
  if (hootLanguage === 'ar') return voices[0] || null;
  for (var i = 0; i < FRIENDLY_BROWSER_VOICES.length; i++) {
    for (var j = 0; j < voices.length; j++) {
      if (FRIENDLY_BROWSER_VOICES[i].test(voices[j].name)) return voices[j];
    }
  }
  return voices[0] || null;
}

// ----- One voice for a whole game -----
// Hoot starts with Leda. If Leda can't say a line, the browser voice reads that line AND the rest of the game,
// so the two voices never take turns. The next game tries Leda again.
var hootGameVoice = 'leda'; // 'leda' or 'browser'

// A new game is ready: try Leda again. The game's first line is asked for now, so if Leda is resting
// Hoot knows before the show starts and uses one voice from the first word.
function startGameVoice(text, token, playerLabel) {
  hootGameVoice = 'leda';
  if (!text || !token) return;
  loadHootClip(text, token, playerLabel).then(function (url) {
    if (!url) hootGameVoice = 'browser';
  });
}

// Backup plan: read the line with the browser's own voice (never while Leda audio is playing)
var hootBrowserLine = null; // kept here so the browser doesn't lose the line before it ends
function speakWithBrowserVoice(text, myPlayId) {
  return new Promise(function (resolve) {
    if (!('speechSynthesis' in window) || myPlayId !== hootVoicePlayId) return resolve();
    if (hootVoiceAudio) {
      hootVoiceAudio.onended = hootVoiceAudio.onerror = null;
      try { hootVoiceAudio.pause(); hootVoiceAudio.currentTime = 0; } catch (err) {}
    }
    try {
      var utterance = new SpeechSynthesisUtterance(text);
      var voice = pickFriendlyBrowserVoice();
      if (voice) {
        utterance.voice = voice;
        utterance.lang = voice.lang;
      }
      utterance.rate = HOOT_TALK_SPEED - 0.03; // browser voices run a little fast
      utterance.volume = hootVoiceLevel();
      utterance.pitch = 1.1; // a little brighter, but not a squeaky baby voice
      var safetyTimer = setTimeout(resolve, 5000 + text.length * 120);
      utterance.onend = utterance.onerror = function () {
        clearTimeout(safetyTimer);
        resolve();
      };
      // Some browsers start a line late, even after it was stopped. Never let that one talk over a newer line.
      utterance.onstart = function () {
        if (myPlayId !== hootVoicePlayId) window.speechSynthesis.cancel();
      };
      hootBrowserLine = utterance;
      window.speechSynthesis.cancel();
      // A tiny wait, because a line sent right after "cancel" can get lost
      setTimeout(function () {
        if (myPlayId !== hootVoicePlayId) {
          clearTimeout(safetyTimer);
          return resolve();
        }
        window.speechSynthesis.speak(utterance);
      }, 60);
    } catch (err) {
      resolve();
    }
  });
}

// Says one line. Resolves when Hoot finishes talking (or is stopped).
// playerLabel fills in {player}: "Player 1" ... "Player 8" or "Superstar".
// onlyLedaMs: for a quick reaction to a tap. If Leda isn't ready in this time Hoot stays quiet (the words are on the
// screen), so he never answers late or in another voice.
async function hootSay(text, token, playerLabel, onlyLedaMs) {
  // Background music gets quieter while Hoot talks
  var talking = hootSayNow(text, token, playerLabel, onlyLedaMs);
  var myId = hootVoicePlayId;
  hootMusicDuck(true);
  try {
    return await talking;
  } finally {
    if (myId === hootVoicePlayId) hootMusicDuck(false);
  }
}

async function hootSayNow(text, token, playerLabel, onlyLedaMs) {
  stopHootVoice();
  var myPlayId = hootVoicePlayId;
  if (!text) return;
  var spoken = fillHootPlayer(text, playerLabel);

  var url = '';
  if (hootGameVoice === 'leda' && (token || isHootFixedLine(text))) {
    var clip = loadHootClip(text, token, playerLabel);
    hootLineReached(spoken); // now get the lines after this one ready
    url = await waitForHootClip(clip, isHootFixedLine(text), onlyLedaMs);
  }
  if (myPlayId !== hootVoicePlayId) return;

  if (!url) {
    if (onlyLedaMs && hootGameVoice === 'leda') return;
    hootGameVoice = 'browser'; // from here to the end of this game, only this voice
    return speakWithBrowserVoice(spoken, myPlayId);
  }

  var audio = getHootAudioElement();
  return new Promise(function (resolve) {
    var done = false;
    function finish() {
      if (done) return;
      done = true;
      audio.onended = audio.onerror = null;
      if (hootVoiceFinish === finish) hootVoiceFinish = null;
      resolve();
    }
    function useBackupVoice() {
      if (done) return;
      done = true;
      audio.onended = audio.onerror = null;
      if (hootVoiceFinish === finish) hootVoiceFinish = null;
      if (myPlayId !== hootVoicePlayId) return resolve();
      hootGameVoice = 'browser';
      speakWithBrowserVoice(spoken, myPlayId).then(resolve);
    }
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (err) {}
    }
    hootVoiceFinish = finish;
    audio.onended = finish;
    audio.onerror = useBackupVoice;
    audio.src = url;
    audio.defaultPlaybackRate = HOOT_TALK_SPEED;
    audio.playbackRate = HOOT_TALK_SPEED;
    audio.preservesPitch = true; // slower, but Hoot's voice stays the same pitch
    audio.volume = hootVoiceLevel();
    var playing = audio.play();
    if (playing && playing.catch) {
      playing.catch(function (err) {
        // Stopped by a newer line, or the page wasn't tapped yet: stay quiet, never start a second voice
        if (err && (err.name === 'AbortError' || err.name === 'NotAllowedError')) finish();
        else useBackupVoice();
      });
    }
  });
}

// Stops whatever Hoot is saying right now (audio, queued waits, and browser voice)
function stopHootVoice() {
  hootVoicePlayId = hootVoicePlayId + 1;
  if (hootVoiceAudio) {
    hootVoiceAudio.onended = hootVoiceAudio.onerror = null;
    try { hootVoiceAudio.pause(); hootVoiceAudio.currentTime = 0; } catch (err) {}
    try { hootVoiceAudio.removeAttribute('src'); hootVoiceAudio.load(); } catch (err) {}
  }
  if (hootVoiceFinish) {
    var done = hootVoiceFinish;
    hootVoiceFinish = null;
    done();
  }
  if ('speechSynthesis' in window) {
    try { window.speechSynthesis.cancel(); } catch (err) {}
  }
}

window.addEventListener('pagehide', stopHootVoice);
window.addEventListener('beforeunload', stopHootVoice);

// Frees the downloaded clips (call when starting a brand new game)
function clearHootVoice() {
  stopHootVoice();
  Object.keys(hootVoiceClips).forEach(function (text) {
    hootVoiceClips[text].then(function (url) {
      if (url) URL.revokeObjectURL(url);
    });
  });
  hootVoiceClips = {};
  hootVoiceAhead = [];
  // Only our ready-made lines are still saved in the browser
  Object.keys(hootReadyClips).forEach(function (key) { if (!isSavedHootKey(key)) delete hootReadyClips[key]; });
}


// ===== Game cartoon (AI-directed animation) =====
// Gemini sends a small script: the game items on screen ("cartoonItems") and, for every step,
// a few actions from a fixed list ("scene"). This player acts it out in the browser with the
// players' own avatars, so there is no video to make and nothing new to safety-check.
// In a scene, "player" means the player whose turn it is.

// Happy confetti that rains over a card (only a little when the child prefers less motion)
function launchConfetti(target) {
  var card = target || document.querySelector('.show-card'); // the Game Inventor show, or any card a page passes in
  if (!card) return;
  var old = card.querySelector('.confetti-layer');
  if (old) old.remove();
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var colors = ['#FF6B8B', '#FFD84D', '#5ED3A2', '#6FB7FF', '#B48CFF', '#FF9F45'];
  var pieces = '';
  var count = calm ? 24 : 120;
  for (var i = 0; i < count; i++) {
    var w = 6 + Math.round(Math.random() * 6);
    var round = Math.random() < 0.3;
    pieces += '<i style="left:' + (Math.random() * 100).toFixed(1) + '%;background:' + colors[i % colors.length] +
      ';width:' + w + 'px;height:' + (round ? w : Math.round(w * 1.6)) + 'px;border-radius:' + (round ? '50%' : '2px') +
      ';--fall:' + (1.4 + Math.random() * 0.8).toFixed(2) + 's;--wait:' + (Math.random() * 0.45).toFixed(2) + 's' +
      ';--drift:' + Math.round(Math.random() * 140 - 70) + 'px;--spin:' + Math.round(Math.random() * 720 - 360) + 'deg"></i>';
  }
  var layer = document.createElement('div');
  layer.className = 'confetti-layer';
  layer.setAttribute('aria-hidden', 'true');
  layer.innerHTML = pieces;
  card.appendChild(layer);
  setTimeout(function () { if (layer.parentNode) layer.remove(); }, 2800);
}

var ANIMATION_ACTIONS = ['appear', 'hide', 'moveTo', 'cover', 'reveal', 'shuffle', 'toss', 'stack', 'wobble', 'fall', 'point', 'cheer', 'score'];
var ANIMATION_AVATARS = ['owl', 'bunny', 'fox', 'bear', 'cat', 'panda', 'frog', 'penguin', 'lion', 'koala', 'mouse', 'unicorn'];
var ANIMATION_CUP_COLORS = { blue: '#A9D9FA', pink: '#F8B9D5', green: '#A7E8C6', yellow: '#FFE58F', purple: '#DCC6F5', orange: '#FFD8BC' };
var ANIMATION_BLOCKED_EMOJI = ['🔪', '🗡', '⚔', '🔫', '💣', '🧨', '🔥', '🕯', '💊', '💉', '🪓', '✂', '🪚', '🔨', '⚡', '🍷', '🍺', '🚬', '🩸', '☠', '💀', '🔌', '🔋', '🧲', '🎈', '🪡', '🥢', '🍴'];
var MAX_SHOW_PLAYERS = 8;
var MAX_SHOW_TEAMS = 4; // Teams mode: 2 to 4 teams, each team against the others
var ANIMATION_RESERVED_IDS = ['player', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8'];
var MAX_ANIMATION_ITEMS = 8;
var MAX_ACTIONS_PER_STEP = 5;

function isSafeAnimationEmoji(text) {
  if (typeof text !== 'string' || !text || text.length > 8) return false;
  if (!/\p{Extended_Pictographic}/u.test(text) || /[A-Za-z0-9<>&"']/.test(text)) return false;
  for (var i = 0; i < ANIMATION_BLOCKED_EMOJI.length; i++) {
    if (text.indexOf(ANIMATION_BLOCKED_EMOJI[i]) !== -1) return false;
  }
  return true;
}

// Checks the AI's cartoon and keeps only what the player understands.
// rawItems: the "cartoonItems" list. sceneLists: one list of actions per step.
// Returns { items, scenes } or null, so the page can simply play without a cartoon.
function cleanGameAnimation(rawItems, sceneLists, isTextSafe, options) {
  if (!Array.isArray(rawItems) || !Array.isArray(sceneLists)) return null;
  var textOk = typeof isTextSafe === 'function' ? isTextSafe : function () { return true; };
  var strictDrawingsOnly = !!(options && options.strictDrawingsOnly);

  var items = [];
  var ids = { player: true };
  for (var i = 0; i < rawItems.length && items.length < MAX_ANIMATION_ITEMS; i++) {
    var a = rawItems[i] || {};
    var id = typeof a.id === 'string' ? a.id.trim().slice(0, 24) : '';
    if (!id || ids[id] || ANIMATION_RESERVED_IDS.indexOf(id) !== -1) continue;
    var name = typeof a.name === 'string' ? a.name.slice(0, 30) : '';
    if (name && !textOk(name)) continue;
    var item = { id: id, look: 'emoji', name: name, hidden: a.hidden === true };
    var cupNamedOk = !name || nameMatchesDrawing(name.toLowerCase(), 'cup');
    var drawing = a.look === 'cup' && cupNamedOk ? '' : pickDrawing(a); // our own cartoon drawing of the object, when we have one
    if (a.look === 'cup' && cupNamedOk) {
      item.look = 'cup';
      item.color = ANIMATION_CUP_COLORS[a.color] || ANIMATION_CUP_COLORS.blue;
    } else if (drawing) {
      item.look = 'drawing';
      item.drawing = drawing;
    } else if (!strictDrawingsOnly && cleanShapes(a.shapes)) {
      item.look = 'shapes'; // any other object: drawn from the AI's simple shapes, in our style
      item.shapes = cleanShapes(a.shapes);
    } else if (!strictDrawingsOnly && isSafeAnimationEmoji(a.emoji)) {
      item.emoji = a.emoji;
    } else {
      continue; // unknown, unrecognized, or unsafe picture: do not force into a cartoon
    }
    ids[id] = true;
    items.push(item);
  }
  if (!items.length) return null;

  function isActor(value) { return typeof value === 'string' && ids[value] === true; }

  var scenes = [];
  var actionCount = 0;
  for (var s = 0; s < sceneLists.length; s++) {
    var rawScene = Array.isArray(sceneLists[s]) ? sceneLists[s] : [];
    var scene = [];
    for (var k = 0; k < rawScene.length && scene.length < MAX_ACTIONS_PER_STEP; k++) {
      var act = rawScene[k] || {};
      if (ANIMATION_ACTIONS.indexOf(act.do) === -1) continue; // unknown actions are skipped
      var clean = { do: act.do };
      if (act.do === 'score') {
        if (!isActor(act.at)) continue;
        var scoreText = typeof act.text === 'string' ? act.text.slice(0, 24) : '';
        if (!scoreText || !textOk(scoreText)) continue;
        clean.at = act.at;
        clean.text = scoreText;
      } else {
        if (!isActor(act.actor)) continue;
        clean.actor = act.actor;
        if (['cover', 'reveal', 'toss', 'stack'].indexOf(act.do) !== -1) {
          if (!isActor(act.target) || act.target === act.actor) continue;
          clean.target = act.target;
        }
        if (act.do === 'point' && isActor(act.target)) clean.target = act.target;
        if (act.do === 'shuffle') {
          if (!isActor(act.with) || act.with === act.actor) continue;
          clean.with = act.with;
        }
        if (act.do === 'moveTo') {
          if (!isActor(act.to) || act.to === act.actor) continue;
          clean.to = act.to;
        }
      }
      scene.push(clean);
    }
    actionCount += scene.length;
    scenes.push(scene);
  }
  if (!actionCount) return null;
  return { items: items, scenes: scenes };
}

function drawAnimationCup(color) {
  return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
    '<ellipse cx="50" cy="96" rx="44" ry="4" fill="#514168" opacity=".15"/>' +
    '<path d="M28 8H72L90 92H10Z" fill="' + color + '" stroke="#514168" stroke-width="4" stroke-linejoin="round"/>' +
    '<rect x="24" y="4" width="52" height="9" rx="4" fill="' + color + '" stroke="#514168" stroke-width="4"/>' +
    '<path d="M34 22L22 84" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".6"/>' +
    '<rect x="8" y="84" width="84" height="10" rx="4" fill="' + color + '" stroke="#514168" stroke-width="4"/></svg>';
}

// ===== Cartoon drawings of everyday objects =====
// The game's real objects (from the child's photo or what they typed) are shown as our own drawings,
// in the same style as the rest of Kidventure: purple ink outlines and soft colours. The AI picks a
// drawing by name; if it sends an emoji, the app swaps in the matching drawing when there is one.
// Every drawing is 100 x 100 and stands on the floor at the bottom.
var DRAW_INK = 'stroke="#514168" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';
var DRAW_SHADOW = '<ellipse cx="50" cy="96" rx="36" ry="4" fill="#514168" opacity=".15"/>';
// Art things, for photos of a painting table
var ART_DRAWINGS = {
  elephant: "<ellipse cx=\"50\" cy=\"94\" rx=\"32\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><ellipse cx=\"33\" cy=\"86\" rx=\"10\" ry=\"6.5\" fill=\"#BFC6DC\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"67\" cy=\"86\" rx=\"10\" ry=\"6.5\" fill=\"#BFC6DC\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"71\" rx=\"21\" ry=\"21\" fill=\"#BFC6DC\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"74\" rx=\"12.5\" ry=\"14\" fill=\"#E3E7F2\"/><ellipse cx=\"22\" cy=\"36\" rx=\"15\" ry=\"18\" fill=\"#BFC6DC\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"78\" cy=\"36\" rx=\"15\" ry=\"18\" fill=\"#BFC6DC\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"22\" cy=\"37\" rx=\"9\" ry=\"12\" fill=\"#FFC4DC\"/><ellipse cx=\"78\" cy=\"37\" rx=\"9\" ry=\"12\" fill=\"#FFC4DC\"/><circle cx=\"50\" cy=\"36\" r=\"24\" fill=\"#BFC6DC\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M44 41Q44 58 36 62Q33 66 38 67Q52 66 56 41Z\" fill=\"#BFC6DC\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M43 50q5 2 11 0M41 57q5 2 9 0\" fill=\"none\" stroke=\"#514168\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"41\" cy=\"34\" r=\"3.4\" fill=\"#514168\"/><circle cx=\"42.1\" cy=\"32.8\" r=\"1.2\" fill=\"#FFFFFF\"/><circle cx=\"59\" cy=\"34\" r=\"3.4\" fill=\"#514168\"/><circle cx=\"60.1\" cy=\"32.8\" r=\"1.2\" fill=\"#FFFFFF\"/><ellipse cx=\"34\" cy=\"42\" rx=\"4\" ry=\"2.4\" fill=\"#FF9FC9\" opacity=\".8\"/><ellipse cx=\"66\" cy=\"42\" rx=\"4\" ry=\"2.4\" fill=\"#FF9FC9\" opacity=\".8\"/><ellipse cx=\"29\" cy=\"66\" rx=\"6\" ry=\"10\" fill=\"#BFC6DC\" transform=\"rotate(24 29 66)\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"71\" cy=\"66\" rx=\"6\" ry=\"10\" fill=\"#BFC6DC\" transform=\"rotate(-24 71 66)\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  giraffe: "<ellipse cx=\"50\" cy=\"94\" rx=\"32\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><ellipse cx=\"33\" cy=\"86\" rx=\"10\" ry=\"6.5\" fill=\"#FFD97A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"67\" cy=\"86\" rx=\"10\" ry=\"6.5\" fill=\"#FFD97A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"71\" rx=\"21\" ry=\"21\" fill=\"#FFD97A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"74\" rx=\"12.5\" ry=\"14\" fill=\"#FFF0C2\"/><path d=\"M41 15V5M59 15V5\" fill=\"none\" stroke=\"#514168\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"41\" cy=\"5\" r=\"3.6\" fill=\"#C98B5A\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"59\" cy=\"5\" r=\"3.6\" fill=\"#C98B5A\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"24\" cy=\"22\" rx=\"9\" ry=\"5\" fill=\"#FFD97A\" transform=\"rotate(20 24 22)\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"76\" cy=\"22\" rx=\"9\" ry=\"5\" fill=\"#FFD97A\" transform=\"rotate(-20 76 22)\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"36\" r=\"24\" fill=\"#FFD97A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"47\" rx=\"14\" ry=\"9\" fill=\"#FFF0C2\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"45\" cy=\"46\" r=\"1.4\" fill=\"#514168\"/><circle cx=\"55\" cy=\"46\" r=\"1.4\" fill=\"#514168\"/><circle cx=\"34\" cy=\"24\" r=\"3.6\" fill=\"#E0A057\"/><circle cx=\"64\" cy=\"21\" r=\"3.4\" fill=\"#E0A057\"/><circle cx=\"50\" cy=\"17\" r=\"2.8\" fill=\"#E0A057\"/><circle cx=\"41\" cy=\"34\" r=\"3.4\" fill=\"#514168\"/><circle cx=\"42.1\" cy=\"32.8\" r=\"1.2\" fill=\"#FFFFFF\"/><circle cx=\"59\" cy=\"34\" r=\"3.4\" fill=\"#514168\"/><circle cx=\"60.1\" cy=\"32.8\" r=\"1.2\" fill=\"#FFFFFF\"/><ellipse cx=\"34\" cy=\"42\" rx=\"4\" ry=\"2.4\" fill=\"#FF9FC9\" opacity=\".8\"/><ellipse cx=\"66\" cy=\"42\" rx=\"4\" ry=\"2.4\" fill=\"#FF9FC9\" opacity=\".8\"/><ellipse cx=\"29\" cy=\"66\" rx=\"6\" ry=\"10\" fill=\"#FFD97A\" transform=\"rotate(24 29 66)\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"71\" cy=\"66\" rx=\"6\" ry=\"10\" fill=\"#FFD97A\" transform=\"rotate(-24 71 66)\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"38\" cy=\"62\" r=\"3\" fill=\"#E0A057\"/><circle cx=\"63\" cy=\"64\" r=\"3.2\" fill=\"#E0A057\"/><circle cx=\"35\" cy=\"76\" r=\"2.6\" fill=\"#E0A057\"/><circle cx=\"66\" cy=\"77\" r=\"2.8\" fill=\"#E0A057\"/>",
  lion: "<ellipse cx=\"50\" cy=\"94\" rx=\"32\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><ellipse cx=\"33\" cy=\"86\" rx=\"10\" ry=\"6.5\" fill=\"#FFD27A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"67\" cy=\"86\" rx=\"10\" ry=\"6.5\" fill=\"#FFD27A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"71\" rx=\"21\" ry=\"21\" fill=\"#FFD27A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"74\" rx=\"12.5\" ry=\"14\" fill=\"#FFEFC6\"/><circle cx=\"77.0\" cy=\"36.0\" r=\"8.5\" fill=\"#E89A4C\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"73.38266937273936\" cy=\"49.50002862979028\" r=\"8.5\" fill=\"#E89A4C\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"63.49994274035873\" cy=\"59.382718960955664\" r=\"8.5\" fill=\"#E89A4C\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"49.99990082346221\" cy=\"62.99999999981785\" r=\"8.5\" fill=\"#E89A4C\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"36.49988548096033\" cy=\"59.38261978420755\" r=\"8.5\" fill=\"#E89A4C\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"26.61723145114351\" cy=\"49.49985685074505\" r=\"8.5\" fill=\"#E89A4C\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"23.00000000072859\" cy=\"35.99980164692443\" r=\"8.5\" fill=\"#E89A4C\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"26.617429804639738\" cy=\"22.499799591893094\" r=\"8.5\" fill=\"#E89A4C\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"36.500229039050794\" cy=\"12.617181863558184\" r=\"8.5\" fill=\"#E89A4C\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50.00029752961336\" cy=\"9.000000001639332\" r=\"8.5\" fill=\"#E89A4C\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"63.50028629699201\" cy=\"12.617479393802522\" r=\"8.5\" fill=\"#E89A4C\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"73.38286772371166\" cy=\"22.500314929028775\" r=\"8.5\" fill=\"#E89A4C\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"36\" r=\"24\" fill=\"#FFD27A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"44\" rx=\"10\" ry=\"7\" fill=\"#FFF4DC\"/><ellipse cx=\"50\" cy=\"41\" rx=\"3.6\" ry=\"2.6\" fill=\"#514168\"/><path d=\"M45 47q5 5 10 0\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"41\" cy=\"34\" r=\"3.4\" fill=\"#514168\"/><circle cx=\"42.1\" cy=\"32.8\" r=\"1.2\" fill=\"#FFFFFF\"/><circle cx=\"59\" cy=\"34\" r=\"3.4\" fill=\"#514168\"/><circle cx=\"60.1\" cy=\"32.8\" r=\"1.2\" fill=\"#FFFFFF\"/><ellipse cx=\"34\" cy=\"42\" rx=\"4\" ry=\"2.4\" fill=\"#FF9FC9\" opacity=\".8\"/><ellipse cx=\"66\" cy=\"42\" rx=\"4\" ry=\"2.4\" fill=\"#FF9FC9\" opacity=\".8\"/><ellipse cx=\"29\" cy=\"66\" rx=\"6\" ry=\"10\" fill=\"#FFD27A\" transform=\"rotate(24 29 66)\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"71\" cy=\"66\" rx=\"6\" ry=\"10\" fill=\"#FFD27A\" transform=\"rotate(-24 71 66)\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  tiger: "<ellipse cx=\"50\" cy=\"94\" rx=\"32\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><ellipse cx=\"33\" cy=\"86\" rx=\"10\" ry=\"6.5\" fill=\"#FFB066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"67\" cy=\"86\" rx=\"10\" ry=\"6.5\" fill=\"#FFB066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"71\" rx=\"21\" ry=\"21\" fill=\"#FFB066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"74\" rx=\"12.5\" ry=\"14\" fill=\"#FFF4E2\"/><circle cx=\"30\" cy=\"15\" r=\"9\" fill=\"#FFB066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"70\" cy=\"15\" r=\"9\" fill=\"#FFB066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"30\" cy=\"15\" r=\"4.5\" fill=\"#FFE0C2\"/><circle cx=\"70\" cy=\"15\" r=\"4.5\" fill=\"#FFE0C2\"/><circle cx=\"50\" cy=\"36\" r=\"24\" fill=\"#FFB066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"44\" rx=\"11\" ry=\"7.5\" fill=\"#FFF4E2\"/><ellipse cx=\"50\" cy=\"42\" rx=\"3.6\" ry=\"2.6\" fill=\"#FF8CB8\"/><path d=\"M45 47q5 5 10 0\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M50 13v8M42 14l2 7M58 14l-2 7M27 32h6M73 32h-6M28 40h5M72 40h-5\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"41\" cy=\"34\" r=\"3.4\" fill=\"#514168\"/><circle cx=\"42.1\" cy=\"32.8\" r=\"1.2\" fill=\"#FFFFFF\"/><circle cx=\"59\" cy=\"34\" r=\"3.4\" fill=\"#514168\"/><circle cx=\"60.1\" cy=\"32.8\" r=\"1.2\" fill=\"#FFFFFF\"/><ellipse cx=\"34\" cy=\"42\" rx=\"4\" ry=\"2.4\" fill=\"#FF9FC9\" opacity=\".8\"/><ellipse cx=\"66\" cy=\"42\" rx=\"4\" ry=\"2.4\" fill=\"#FF9FC9\" opacity=\".8\"/><ellipse cx=\"29\" cy=\"66\" rx=\"6\" ry=\"10\" fill=\"#FFB066\" transform=\"rotate(24 29 66)\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"71\" cy=\"66\" rx=\"6\" ry=\"10\" fill=\"#FFB066\" transform=\"rotate(-24 71 66)\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M30 72h6M70 72h-6M31 80h5M69 80h-5\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
  monkey: "<ellipse cx=\"50\" cy=\"94\" rx=\"32\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M70 82Q90 80 86 64Q83 56 78 62\" fill=\"none\" stroke=\"#B98256\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><ellipse cx=\"33\" cy=\"86\" rx=\"10\" ry=\"6.5\" fill=\"#B98256\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"67\" cy=\"86\" rx=\"10\" ry=\"6.5\" fill=\"#B98256\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"71\" rx=\"21\" ry=\"21\" fill=\"#B98256\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"74\" rx=\"12.5\" ry=\"14\" fill=\"#F3D3AE\"/><circle cx=\"23\" cy=\"36\" r=\"9\" fill=\"#B98256\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"77\" cy=\"36\" r=\"9\" fill=\"#B98256\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"23\" cy=\"36\" r=\"4.6\" fill=\"#F3D3AE\"/><circle cx=\"77\" cy=\"36\" r=\"4.6\" fill=\"#F3D3AE\"/><circle cx=\"50\" cy=\"36\" r=\"24\" fill=\"#B98256\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 26C40 18 30 28 34 38C32 52 44 56 50 56S68 52 66 38C70 28 60 18 50 26Z\" fill=\"#F3D3AE\"/><circle cx=\"47.5\" cy=\"42\" r=\"1.2\" fill=\"#514168\"/><circle cx=\"52.5\" cy=\"42\" r=\"1.2\" fill=\"#514168\"/><path d=\"M45 47q5 5 10 0\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"41\" cy=\"34\" r=\"3.4\" fill=\"#514168\"/><circle cx=\"42.1\" cy=\"32.8\" r=\"1.2\" fill=\"#FFFFFF\"/><circle cx=\"59\" cy=\"34\" r=\"3.4\" fill=\"#514168\"/><circle cx=\"60.1\" cy=\"32.8\" r=\"1.2\" fill=\"#FFFFFF\"/><ellipse cx=\"34\" cy=\"42\" rx=\"4\" ry=\"2.4\" fill=\"#FF9FC9\" opacity=\".8\"/><ellipse cx=\"66\" cy=\"42\" rx=\"4\" ry=\"2.4\" fill=\"#FF9FC9\" opacity=\".8\"/><ellipse cx=\"29\" cy=\"66\" rx=\"6\" ry=\"10\" fill=\"#B98256\" transform=\"rotate(24 29 66)\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"71\" cy=\"66\" rx=\"6\" ry=\"10\" fill=\"#B98256\" transform=\"rotate(-24 71 66)\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  horse: "<ellipse cx=\"50\" cy=\"94\" rx=\"32\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M22 30Q12 44 22 60L34 52Z\" fill=\"#7A4E34\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"33\" cy=\"86\" rx=\"10\" ry=\"6.5\" fill=\"#C98B5A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"67\" cy=\"86\" rx=\"10\" ry=\"6.5\" fill=\"#C98B5A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"71\" rx=\"21\" ry=\"21\" fill=\"#C98B5A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"74\" rx=\"12.5\" ry=\"14\" fill=\"#E9C49C\"/><path d=\"M31 20L30 4L43 13Z\" fill=\"#C98B5A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M69 20L70 4L57 13Z\" fill=\"#C98B5A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"36\" r=\"24\" fill=\"#C98B5A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M43 10Q50 4 58 10Q60 22 52 28Q42 24 43 10Z\" fill=\"#7A4E34\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"48\" rx=\"13\" ry=\"9\" fill=\"#E9C49C\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"45.5\" cy=\"47\" r=\"1.5\" fill=\"#514168\"/><circle cx=\"54.5\" cy=\"47\" r=\"1.5\" fill=\"#514168\"/><circle cx=\"41\" cy=\"34\" r=\"3.4\" fill=\"#514168\"/><circle cx=\"42.1\" cy=\"32.8\" r=\"1.2\" fill=\"#FFFFFF\"/><circle cx=\"59\" cy=\"34\" r=\"3.4\" fill=\"#514168\"/><circle cx=\"60.1\" cy=\"32.8\" r=\"1.2\" fill=\"#FFFFFF\"/><ellipse cx=\"34\" cy=\"42\" rx=\"4\" ry=\"2.4\" fill=\"#FF9FC9\" opacity=\".8\"/><ellipse cx=\"66\" cy=\"42\" rx=\"4\" ry=\"2.4\" fill=\"#FF9FC9\" opacity=\".8\"/><ellipse cx=\"29\" cy=\"66\" rx=\"6\" ry=\"10\" fill=\"#C98B5A\" transform=\"rotate(24 29 66)\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"71\" cy=\"66\" rx=\"6\" ry=\"10\" fill=\"#C98B5A\" transform=\"rotate(-24 71 66)\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  cow: "<ellipse cx=\"50\" cy=\"94\" rx=\"32\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><ellipse cx=\"33\" cy=\"86\" rx=\"10\" ry=\"6.5\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"67\" cy=\"86\" rx=\"10\" ry=\"6.5\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"71\" rx=\"21\" ry=\"21\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"74\" rx=\"12.5\" ry=\"14\" fill=\"#FFE3EE\"/><path d=\"M34 14Q28 10 28 3Q38 4 41 12Z\" fill=\"#FFE8B8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M66 14Q72 10 72 3Q62 4 59 12Z\" fill=\"#FFE8B8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"21\" cy=\"27\" rx=\"10\" ry=\"5.5\" fill=\"#FFFFFF\" transform=\"rotate(16 21 27)\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"79\" cy=\"27\" rx=\"10\" ry=\"5.5\" fill=\"#FFFFFF\" transform=\"rotate(-16 79 27)\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"36\" r=\"24\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M52 12.5C66 12 73 24 72 34C62 38 54 28 52 12.5Z\" fill=\"#6B5A80\"/><ellipse cx=\"50\" cy=\"48\" rx=\"14\" ry=\"9\" fill=\"#FFC4DC\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"45\" cy=\"47\" r=\"1.6\" fill=\"#514168\"/><circle cx=\"55\" cy=\"47\" r=\"1.6\" fill=\"#514168\"/><circle cx=\"41\" cy=\"34\" r=\"3.4\" fill=\"#514168\"/><circle cx=\"42.1\" cy=\"32.8\" r=\"1.2\" fill=\"#FFFFFF\"/><circle cx=\"59\" cy=\"34\" r=\"3.4\" fill=\"#514168\"/><circle cx=\"60.1\" cy=\"32.8\" r=\"1.2\" fill=\"#FFFFFF\"/><ellipse cx=\"34\" cy=\"42\" rx=\"4\" ry=\"2.4\" fill=\"#FF9FC9\" opacity=\".8\"/><ellipse cx=\"66\" cy=\"42\" rx=\"4\" ry=\"2.4\" fill=\"#FF9FC9\" opacity=\".8\"/><ellipse cx=\"29\" cy=\"66\" rx=\"6\" ry=\"10\" fill=\"#FFFFFF\" transform=\"rotate(24 29 66)\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"71\" cy=\"66\" rx=\"6\" ry=\"10\" fill=\"#FFFFFF\" transform=\"rotate(-24 71 66)\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M32 62q8 0 7 9q-6 5-9 0z\" fill=\"#6B5A80\"/>",
  pig: "<ellipse cx=\"50\" cy=\"94\" rx=\"32\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><ellipse cx=\"33\" cy=\"86\" rx=\"10\" ry=\"6.5\" fill=\"#FFB3D1\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"67\" cy=\"86\" rx=\"10\" ry=\"6.5\" fill=\"#FFB3D1\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"71\" rx=\"21\" ry=\"21\" fill=\"#FFB3D1\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"74\" rx=\"12.5\" ry=\"14\" fill=\"#FFD9E8\"/><path d=\"M30 20L26 6L41 13Z\" fill=\"#FF93BE\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M70 20L74 6L59 13Z\" fill=\"#FF93BE\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"36\" r=\"24\" fill=\"#FFB3D1\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"43\" rx=\"8.5\" ry=\"6.2\" fill=\"#FF93BE\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"47\" cy=\"43\" r=\"1.5\" fill=\"#514168\"/><circle cx=\"53\" cy=\"43\" r=\"1.5\" fill=\"#514168\"/><path d=\"M46 53q4 3 8 0\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"41\" cy=\"34\" r=\"3.4\" fill=\"#514168\"/><circle cx=\"42.1\" cy=\"32.8\" r=\"1.2\" fill=\"#FFFFFF\"/><circle cx=\"59\" cy=\"34\" r=\"3.4\" fill=\"#514168\"/><circle cx=\"60.1\" cy=\"32.8\" r=\"1.2\" fill=\"#FFFFFF\"/><ellipse cx=\"34\" cy=\"42\" rx=\"4\" ry=\"2.4\" fill=\"#FF9FC9\" opacity=\".8\"/><ellipse cx=\"66\" cy=\"42\" rx=\"4\" ry=\"2.4\" fill=\"#FF9FC9\" opacity=\".8\"/><ellipse cx=\"29\" cy=\"66\" rx=\"6\" ry=\"10\" fill=\"#FFB3D1\" transform=\"rotate(24 29 66)\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"71\" cy=\"66\" rx=\"6\" ry=\"10\" fill=\"#FFB3D1\" transform=\"rotate(-24 71 66)\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  sheep: "<ellipse cx=\"50\" cy=\"94\" rx=\"32\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><circle cx=\"30\" cy=\"64\" r=\"11\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"29\" cy=\"78\" r=\"11\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"40\" cy=\"86\" r=\"11\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"60\" cy=\"86\" r=\"11\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"71\" cy=\"78\" r=\"11\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"70\" cy=\"64\" r=\"11\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"58\" r=\"11\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"73\" rx=\"20\" ry=\"17\" fill=\"#FFFFFF\"/><ellipse cx=\"38\" cy=\"92\" rx=\"5\" ry=\"4\" fill=\"#6B5A80\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"62\" cy=\"92\" rx=\"5\" ry=\"4\" fill=\"#6B5A80\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"23\" cy=\"37\" rx=\"9\" ry=\"5\" fill=\"#F3D3C4\" transform=\"rotate(18 23 37)\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"77\" cy=\"37\" rx=\"9\" ry=\"5\" fill=\"#F3D3C4\" transform=\"rotate(-18 77 37)\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"37\" rx=\"21\" ry=\"20\" fill=\"#F9E2D4\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"30\" cy=\"20\" r=\"8.5\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"40\" cy=\"12\" r=\"8.5\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"52\" cy=\"10\" r=\"8.5\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"63\" cy=\"14\" r=\"8.5\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"71\" cy=\"22\" r=\"8.5\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"42\" cy=\"37\" r=\"3.4\" fill=\"#514168\"/><circle cx=\"43.1\" cy=\"35.8\" r=\"1.2\" fill=\"#FFFFFF\"/><circle cx=\"58\" cy=\"37\" r=\"3.4\" fill=\"#514168\"/><circle cx=\"59.1\" cy=\"35.8\" r=\"1.2\" fill=\"#FFFFFF\"/><ellipse cx=\"36\" cy=\"44\" rx=\"4\" ry=\"2.4\" fill=\"#FF9FC9\" opacity=\".8\"/><ellipse cx=\"64\" cy=\"44\" rx=\"4\" ry=\"2.4\" fill=\"#FF9FC9\" opacity=\".8\"/><ellipse cx=\"50\" cy=\"42\" rx=\"3.6\" ry=\"2.6\" fill=\"#514168\"/><path d=\"M45 48q5 4 10 0\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
  panda: "<ellipse cx=\"50\" cy=\"94\" rx=\"32\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><ellipse cx=\"33\" cy=\"86\" rx=\"10\" ry=\"6.5\" fill=\"#6B5A80\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"67\" cy=\"86\" rx=\"10\" ry=\"6.5\" fill=\"#6B5A80\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"71\" rx=\"21\" ry=\"21\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"74\" rx=\"12.5\" ry=\"14\" fill=\"#FFFFFF\"/><circle cx=\"29\" cy=\"16\" r=\"9\" fill=\"#6B5A80\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"71\" cy=\"16\" r=\"9\" fill=\"#6B5A80\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"36\" r=\"24\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"40\" cy=\"34\" rx=\"7.5\" ry=\"8.5\" fill=\"#6B5A80\" transform=\"rotate(20 40 34)\"/><ellipse cx=\"60\" cy=\"34\" rx=\"7.5\" ry=\"8.5\" fill=\"#6B5A80\" transform=\"rotate(-20 60 34)\"/><circle cx=\"41\" cy=\"34\" r=\"4.6\" fill=\"#FFFFFF\"/><circle cx=\"59\" cy=\"34\" r=\"4.6\" fill=\"#FFFFFF\"/><ellipse cx=\"50\" cy=\"42\" rx=\"3.6\" ry=\"2.6\" fill=\"#514168\"/><path d=\"M45 47q5 5 10 0\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"41\" cy=\"34\" r=\"3.4\" fill=\"#514168\"/><circle cx=\"42.1\" cy=\"32.8\" r=\"1.2\" fill=\"#FFFFFF\"/><circle cx=\"59\" cy=\"34\" r=\"3.4\" fill=\"#514168\"/><circle cx=\"60.1\" cy=\"32.8\" r=\"1.2\" fill=\"#FFFFFF\"/><ellipse cx=\"34\" cy=\"42\" rx=\"4\" ry=\"2.4\" fill=\"#FF9FC9\" opacity=\".8\"/><ellipse cx=\"66\" cy=\"42\" rx=\"4\" ry=\"2.4\" fill=\"#FF9FC9\" opacity=\".8\"/><ellipse cx=\"29\" cy=\"66\" rx=\"6\" ry=\"10\" fill=\"#6B5A80\" transform=\"rotate(24 29 66)\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"71\" cy=\"66\" rx=\"6\" ry=\"10\" fill=\"#6B5A80\" transform=\"rotate(-24 71 66)\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  koala: "<ellipse cx=\"50\" cy=\"94\" rx=\"32\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><ellipse cx=\"33\" cy=\"86\" rx=\"10\" ry=\"6.5\" fill=\"#C3C6D8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"67\" cy=\"86\" rx=\"10\" ry=\"6.5\" fill=\"#C3C6D8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"71\" rx=\"21\" ry=\"21\" fill=\"#C3C6D8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"74\" rx=\"12.5\" ry=\"14\" fill=\"#F0F1F8\"/><circle cx=\"24\" cy=\"24\" r=\"13\" fill=\"#C3C6D8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"76\" cy=\"24\" r=\"13\" fill=\"#C3C6D8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"24\" cy=\"24\" r=\"7\" fill=\"#FFD6E6\"/><circle cx=\"76\" cy=\"24\" r=\"7\" fill=\"#FFD6E6\"/><circle cx=\"50\" cy=\"36\" r=\"24\" fill=\"#C3C6D8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"40\" rx=\"5\" ry=\"7\" fill=\"#514168\"/><path d=\"M45 51q5 4 10 0\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"41\" cy=\"34\" r=\"3.4\" fill=\"#514168\"/><circle cx=\"42.1\" cy=\"32.8\" r=\"1.2\" fill=\"#FFFFFF\"/><circle cx=\"59\" cy=\"34\" r=\"3.4\" fill=\"#514168\"/><circle cx=\"60.1\" cy=\"32.8\" r=\"1.2\" fill=\"#FFFFFF\"/><ellipse cx=\"34\" cy=\"42\" rx=\"4\" ry=\"2.4\" fill=\"#FF9FC9\" opacity=\".8\"/><ellipse cx=\"66\" cy=\"42\" rx=\"4\" ry=\"2.4\" fill=\"#FF9FC9\" opacity=\".8\"/><ellipse cx=\"29\" cy=\"66\" rx=\"6\" ry=\"10\" fill=\"#C3C6D8\" transform=\"rotate(24 29 66)\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"71\" cy=\"66\" rx=\"6\" ry=\"10\" fill=\"#C3C6D8\" transform=\"rotate(-24 71 66)\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  zebra: "<ellipse cx=\"50\" cy=\"94\" rx=\"32\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><ellipse cx=\"33\" cy=\"86\" rx=\"10\" ry=\"6.5\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"67\" cy=\"86\" rx=\"10\" ry=\"6.5\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"71\" rx=\"21\" ry=\"21\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"74\" rx=\"12.5\" ry=\"14\" fill=\"#FFFFFF\"/><path d=\"M31 20L30 5L43 13Z\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M69 20L70 5L57 13Z\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"36\" r=\"24\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M28 27l8 3M72 27l-8 3M27 37h6M73 37h-6M42 14l3 7M58 14l-3 7\" fill=\"none\" stroke=\"#514168\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M45 11Q50 1 55 11L52 22H48Z\" fill=\"#6B5A80\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"48\" rx=\"12\" ry=\"8\" fill=\"#D9D2E6\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"46\" cy=\"47\" r=\"1.4\" fill=\"#514168\"/><circle cx=\"54\" cy=\"47\" r=\"1.4\" fill=\"#514168\"/><circle cx=\"41\" cy=\"34\" r=\"3.4\" fill=\"#514168\"/><circle cx=\"42.1\" cy=\"32.8\" r=\"1.2\" fill=\"#FFFFFF\"/><circle cx=\"59\" cy=\"34\" r=\"3.4\" fill=\"#514168\"/><circle cx=\"60.1\" cy=\"32.8\" r=\"1.2\" fill=\"#FFFFFF\"/><ellipse cx=\"34\" cy=\"42\" rx=\"4\" ry=\"2.4\" fill=\"#FF9FC9\" opacity=\".8\"/><ellipse cx=\"66\" cy=\"42\" rx=\"4\" ry=\"2.4\" fill=\"#FF9FC9\" opacity=\".8\"/><ellipse cx=\"29\" cy=\"66\" rx=\"6\" ry=\"10\" fill=\"#FFFFFF\" transform=\"rotate(24 29 66)\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"71\" cy=\"66\" rx=\"6\" ry=\"10\" fill=\"#FFFFFF\" transform=\"rotate(-24 71 66)\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M31 66l8 3M69 66l-8 3M30 76h7M70 76h-7\" fill=\"none\" stroke=\"#514168\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
  mousetoy: "<ellipse cx=\"50\" cy=\"94\" rx=\"32\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><ellipse cx=\"33\" cy=\"86\" rx=\"10\" ry=\"6.5\" fill=\"#D5D0E3\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"67\" cy=\"86\" rx=\"10\" ry=\"6.5\" fill=\"#D5D0E3\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"71\" rx=\"21\" ry=\"21\" fill=\"#D5D0E3\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"74\" rx=\"12.5\" ry=\"14\" fill=\"#F4F1FA\"/><circle cx=\"26\" cy=\"17\" r=\"13\" fill=\"#D5D0E3\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"74\" cy=\"17\" r=\"13\" fill=\"#D5D0E3\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"26\" cy=\"17\" r=\"7.5\" fill=\"#FFC4DC\"/><circle cx=\"74\" cy=\"17\" r=\"7.5\" fill=\"#FFC4DC\"/><circle cx=\"50\" cy=\"36\" r=\"24\" fill=\"#D5D0E3\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"42\" rx=\"3.6\" ry=\"2.6\" fill=\"#FF8CB8\"/><path d=\"M45 47q5 5 10 0\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M28 41l-9-2M28 45l-9 2M72 41l9-2M72 45l9 2\" fill=\"none\" stroke=\"#514168\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"41\" cy=\"34\" r=\"3.4\" fill=\"#514168\"/><circle cx=\"42.1\" cy=\"32.8\" r=\"1.2\" fill=\"#FFFFFF\"/><circle cx=\"59\" cy=\"34\" r=\"3.4\" fill=\"#514168\"/><circle cx=\"60.1\" cy=\"32.8\" r=\"1.2\" fill=\"#FFFFFF\"/><ellipse cx=\"34\" cy=\"42\" rx=\"4\" ry=\"2.4\" fill=\"#FF9FC9\" opacity=\".8\"/><ellipse cx=\"66\" cy=\"42\" rx=\"4\" ry=\"2.4\" fill=\"#FF9FC9\" opacity=\".8\"/><ellipse cx=\"29\" cy=\"66\" rx=\"6\" ry=\"10\" fill=\"#D5D0E3\" transform=\"rotate(24 29 66)\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"71\" cy=\"66\" rx=\"6\" ry=\"10\" fill=\"#D5D0E3\" transform=\"rotate(-24 71 66)\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  chicken: "<ellipse cx=\"50\" cy=\"94\" rx=\"24\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M43 84v8M57 84v8M38 92h9M53 92h9\" fill=\"none\" stroke=\"#E89A4C\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><ellipse cx=\"50\" cy=\"56\" rx=\"28\" ry=\"32\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"64\" rx=\"17\" ry=\"21\" fill=\"#FFF4D6\"/><path d=\"M42 27Q38 16 45 17Q48 9 52 16Q60 12 58 26Z\" fill=\"#FF8080\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M22 52Q12 66 24 76Q32 66 30 54Z\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M78 52Q88 66 76 76Q68 66 70 54Z\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M47 58Q46 66 50 67Q54 66 53 58Z\" fill=\"#FF8080\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"41\" cy=\"44\" r=\"4\" fill=\"#514168\"/><circle cx=\"42.1\" cy=\"42.8\" r=\"1.2\" fill=\"#FFFFFF\"/><circle cx=\"59\" cy=\"44\" r=\"4\" fill=\"#514168\"/><circle cx=\"60.1\" cy=\"42.8\" r=\"1.2\" fill=\"#FFFFFF\"/><path d=\"M45 50H55L50 58Z\" fill=\"#FFB347\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"33\" cy=\"52\" rx=\"4\" ry=\"2.4\" fill=\"#FF9FC9\" opacity=\".8\"/><ellipse cx=\"67\" cy=\"52\" rx=\"4\" ry=\"2.4\" fill=\"#FF9FC9\" opacity=\".8\"/>",
  bird: "<ellipse cx=\"50\" cy=\"94\" rx=\"24\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M43 84v8M57 84v8M38 92h9M53 92h9\" fill=\"none\" stroke=\"#E89A4C\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><ellipse cx=\"50\" cy=\"56\" rx=\"28\" ry=\"32\" fill=\"#8CC8F7\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"64\" rx=\"17\" ry=\"21\" fill=\"#E4F4FF\"/><path d=\"M46 25Q42 13 50 15Q56 9 56 25Z\" fill=\"#5FA9E8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M22 52Q12 66 24 76Q32 66 30 54Z\" fill=\"#8CC8F7\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M78 52Q88 66 76 76Q68 66 70 54Z\" fill=\"#8CC8F7\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"41\" cy=\"44\" r=\"4\" fill=\"#514168\"/><circle cx=\"42.1\" cy=\"42.8\" r=\"1.2\" fill=\"#FFFFFF\"/><circle cx=\"59\" cy=\"44\" r=\"4\" fill=\"#514168\"/><circle cx=\"60.1\" cy=\"42.8\" r=\"1.2\" fill=\"#FFFFFF\"/><path d=\"M45 50H55L50 58Z\" fill=\"#FFB347\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"33\" cy=\"52\" rx=\"4\" ry=\"2.4\" fill=\"#FF9FC9\" opacity=\".8\"/><ellipse cx=\"67\" cy=\"52\" rx=\"4\" ry=\"2.4\" fill=\"#FF9FC9\" opacity=\".8\"/>",
  owl: "<ellipse cx=\"50\" cy=\"94\" rx=\"24\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M43 84v8M57 84v8M38 92h9M53 92h9\" fill=\"none\" stroke=\"#E89A4C\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><ellipse cx=\"50\" cy=\"56\" rx=\"28\" ry=\"32\" fill=\"#C9B0EE\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"64\" rx=\"17\" ry=\"21\" fill=\"#F0E6FC\"/><path d=\"M26 36L24 18L40 26Z\" fill=\"#C9B0EE\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M74 36L76 18L60 26Z\" fill=\"#C9B0EE\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M22 52Q12 66 24 76Q32 66 30 54Z\" fill=\"#C9B0EE\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M78 52Q88 66 76 76Q68 66 70 54Z\" fill=\"#C9B0EE\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"41\" cy=\"44\" r=\"9.5\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"59\" cy=\"44\" r=\"9.5\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"41\" cy=\"44\" r=\"4\" fill=\"#514168\"/><circle cx=\"42.1\" cy=\"42.8\" r=\"1.2\" fill=\"#FFFFFF\"/><circle cx=\"59\" cy=\"44\" r=\"4\" fill=\"#514168\"/><circle cx=\"60.1\" cy=\"42.8\" r=\"1.2\" fill=\"#FFFFFF\"/><path d=\"M45 50H55L50 58Z\" fill=\"#FFB347\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"33\" cy=\"52\" rx=\"4\" ry=\"2.4\" fill=\"#FF9FC9\" opacity=\".8\"/><ellipse cx=\"67\" cy=\"52\" rx=\"4\" ry=\"2.4\" fill=\"#FF9FC9\" opacity=\".8\"/>",
  penguin: "<ellipse cx=\"50\" cy=\"94\" rx=\"24\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M43 84v8M57 84v8M38 92h9M53 92h9\" fill=\"none\" stroke=\"#E89A4C\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><ellipse cx=\"50\" cy=\"56\" rx=\"28\" ry=\"32\" fill=\"#6F7FB0\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"64\" rx=\"17\" ry=\"21\" fill=\"#FFFFFF\"/><path d=\"M22 52Q12 66 24 76Q32 66 30 54Z\" fill=\"#6F7FB0\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M78 52Q88 66 76 76Q68 66 70 54Z\" fill=\"#6F7FB0\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"50\" rx=\"19\" ry=\"16\" fill=\"#FFFFFF\"/><circle cx=\"41\" cy=\"44\" r=\"4\" fill=\"#514168\"/><circle cx=\"42.1\" cy=\"42.8\" r=\"1.2\" fill=\"#FFFFFF\"/><circle cx=\"59\" cy=\"44\" r=\"4\" fill=\"#514168\"/><circle cx=\"60.1\" cy=\"42.8\" r=\"1.2\" fill=\"#FFFFFF\"/><path d=\"M45 50H55L50 58Z\" fill=\"#FFB347\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"33\" cy=\"52\" rx=\"4\" ry=\"2.4\" fill=\"#FF9FC9\" opacity=\".8\"/><ellipse cx=\"67\" cy=\"52\" rx=\"4\" ry=\"2.4\" fill=\"#FF9FC9\" opacity=\".8\"/>",
  falcon: "<ellipse cx=\"50\" cy=\"94\" rx=\"24\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M43 84v8M57 84v8M38 92h9M53 92h9\" fill=\"none\" stroke=\"#E89A4C\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><ellipse cx=\"50\" cy=\"56\" rx=\"28\" ry=\"32\" fill=\"#B98256\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"64\" rx=\"17\" ry=\"21\" fill=\"#FBE9D0\"/><path d=\"M32 32Q50 14 68 32Z\" fill=\"#8E5F3E\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M22 52Q12 66 24 76Q32 66 30 54Z\" fill=\"#B98256\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M78 52Q88 66 76 76Q68 66 70 54Z\" fill=\"#B98256\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M44 66h3M53 66h3M48 73h4M42 78h3M55 78h3\" fill=\"none\" stroke=\"#B98256\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"41\" cy=\"44\" r=\"4\" fill=\"#514168\"/><circle cx=\"42.1\" cy=\"42.8\" r=\"1.2\" fill=\"#FFFFFF\"/><circle cx=\"59\" cy=\"44\" r=\"4\" fill=\"#514168\"/><circle cx=\"60.1\" cy=\"42.8\" r=\"1.2\" fill=\"#FFFFFF\"/><path d=\"M45 50H55L50 58Z\" fill=\"#FFB347\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"33\" cy=\"52\" rx=\"4\" ry=\"2.4\" fill=\"#FF9FC9\" opacity=\".8\"/><ellipse cx=\"67\" cy=\"52\" rx=\"4\" ry=\"2.4\" fill=\"#FF9FC9\" opacity=\".8\"/>",
  fish: "<ellipse cx=\"48\" cy=\"90\" rx=\"30\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M76 54L95 36Q90 54 95 74Z\" fill=\"#FF8F5C\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M10 56Q16 30 46 30Q70 30 80 54Q70 80 44 80Q16 80 10 56Z\" fill=\"#FFB066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M13 62Q30 74 72 64Q62 79 44 79Q20 79 13 62Z\" fill=\"#FFE0B8\"/><path d=\"M38 31Q48 14 60 34Z\" fill=\"#FF8F5C\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M44 42q8 12 0 26M56 42q8 12 0 24\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M44 62Q56 64 50 74Q42 72 44 62Z\" fill=\"#FF8F5C\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"28\" cy=\"52\" r=\"4\" fill=\"#514168\"/><circle cx=\"29.4\" cy=\"50.5\" r=\"1.4\" fill=\"#FFFFFF\"/><ellipse cx=\"26\" cy=\"61\" rx=\"3.6\" ry=\"2.2\" fill=\"#FF9FC9\"/>",
  shark: "<ellipse cx=\"48\" cy=\"90\" rx=\"30\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M76 54L96 30Q88 54 94 72Z\" fill=\"#9FB4D6\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M10 56Q16 30 46 30Q70 30 80 54Q70 80 44 80Q16 80 10 56Z\" fill=\"#9FB4D6\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M13 62Q30 74 72 64Q62 79 44 79Q20 79 13 62Z\" fill=\"#FFFFFF\"/><path d=\"M42 31Q46 10 62 14Q56 22 60 34Z\" fill=\"#9FB4D6\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M46 46v10M52 45v11M58 46v10\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M14 63l5 5l4-4l4 5l4-4l3 3\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M42 64Q50 84 60 80Q56 72 56 62Z\" fill=\"#9FB4D6\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"28\" cy=\"52\" r=\"4\" fill=\"#514168\"/><circle cx=\"29.4\" cy=\"50.5\" r=\"1.4\" fill=\"#FFFFFF\"/><ellipse cx=\"26\" cy=\"61\" rx=\"3.6\" ry=\"2.2\" fill=\"#FF9FC9\"/>",
  whale: "<ellipse cx=\"48\" cy=\"90\" rx=\"30\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M74 52Q82 44 80 32Q90 34 90 42Q98 38 99 44Q96 58 78 62Z\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M10 56Q16 30 46 30Q70 30 80 54Q70 80 44 80Q16 80 10 56Z\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M13 62Q30 74 72 64Q62 79 44 79Q20 79 13 62Z\" fill=\"#E4F4FF\"/><path d=\"M44 28V16M44 16q-9-9-14 1M44 16q9-9 14 1\" fill=\"none\" stroke=\"#7CC4F8\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M16 60q8 6 18 2\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M42 64Q50 82 58 74Q56 68 54 62Z\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"28\" cy=\"52\" r=\"4\" fill=\"#514168\"/><circle cx=\"29.4\" cy=\"50.5\" r=\"1.4\" fill=\"#FFFFFF\"/><ellipse cx=\"26\" cy=\"61\" rx=\"3.6\" ry=\"2.2\" fill=\"#FF9FC9\"/>",
  dolphin: "<ellipse cx=\"50\" cy=\"92\" rx=\"30\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M8 60Q18 34 46 30Q50 18 60 16Q58 24 62 32Q82 40 88 62Q98 66 96 76Q86 72 82 74Q78 82 70 82Q74 70 72 64Q52 76 26 68Q14 68 8 60Z\" fill=\"#8FB9E8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M12 61Q30 58 44 60Q58 62 70 60Q52 74 27 67Q16 67 12 61Z\" fill=\"#EAF3FD\"/><circle cx=\"29\" cy=\"50\" r=\"3.6\" fill=\"#514168\"/><circle cx=\"30.2\" cy=\"48.8\" r=\"1.2\" fill=\"#FFFFFF\"/><path d=\"M42 62Q46 80 56 76Q54 68 54 60Z\" fill=\"#8FB9E8\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  turtle: "<ellipse cx=\"50\" cy=\"94\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><circle cx=\"86\" cy=\"60\" r=\"11\" fill=\"#A7E08C\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"84\" cy=\"58\" r=\"2.4\" fill=\"#514168\"/><circle cx=\"85.1\" cy=\"56.8\" r=\"1.2\" fill=\"#FFFFFF\"/><circle cx=\"91\" cy=\"58\" r=\"2.4\" fill=\"#514168\"/><circle cx=\"92.1\" cy=\"56.8\" r=\"1.2\" fill=\"#FFFFFF\"/><ellipse cx=\"28\" cy=\"86\" rx=\"8\" ry=\"6\" fill=\"#A7E08C\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"66\" cy=\"86\" rx=\"8\" ry=\"6\" fill=\"#A7E08C\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M10 76L4 82L16 84Z\" fill=\"#A7E08C\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M10 80Q12 40 46 38Q80 40 80 80Z\" fill=\"#6CC46A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M36 52h20l8 12l-8 12H36l-8-12Z\" fill=\"#B9EBA0\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M28 64H13M64 64h15M37 52l-5-10M55 52l5-9\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
  snake: "<ellipse cx=\"50\" cy=\"94\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><ellipse cx=\"50\" cy=\"82\" rx=\"38\" ry=\"11\" fill=\"#8FD67F\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"68\" rx=\"29\" ry=\"10\" fill=\"#A7E08C\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"56\" rx=\"20\" ry=\"8\" fill=\"#8FD67F\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M42 56Q40 40 44 30Q46 14 62 16Q78 18 76 32Q74 42 60 42Q56 48 60 56Z\" fill=\"#A7E08C\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"58\" cy=\"27\" r=\"2.8\" fill=\"#514168\"/><circle cx=\"59.1\" cy=\"25.8\" r=\"1.2\" fill=\"#FFFFFF\"/><circle cx=\"69\" cy=\"27\" r=\"2.8\" fill=\"#514168\"/><circle cx=\"70.1\" cy=\"25.8\" r=\"1.2\" fill=\"#FFFFFF\"/><path d=\"M76 34l9 2M85 36l4-3M85 36l4 3\" fill=\"none\" stroke=\"#FF6B8B\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"34\" cy=\"82\" r=\"3.5\" fill=\"#FFE066\"/><circle cx=\"50\" cy=\"85\" r=\"3.5\" fill=\"#FFE066\"/><circle cx=\"66\" cy=\"82\" r=\"3.5\" fill=\"#FFE066\"/>",
  crocodile: "<ellipse cx=\"50\" cy=\"94\" rx=\"44\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M4 66Q18 54 36 56L40 46Q52 42 56 54Q78 52 96 74Q80 84 60 84H24Q6 80 4 66Z\" fill=\"#7CCB7A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"46\" cy=\"49\" r=\"6.5\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"47\" cy=\"49\" r=\"3\" fill=\"#514168\"/><path d=\"M8 72l5 5l5-5l5 5l5-5l5 5l5-5\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M8 71H42\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"10\" cy=\"63\" r=\"1.5\" fill=\"#514168\"/><path d=\"M60 53l4-7l5 8l5-6l5 9\" fill=\"#5FB05E\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"34\" y=\"82\" width=\"11\" height=\"10\" rx=\"4\" fill=\"#7CCB7A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"66\" y=\"82\" width=\"11\" height=\"10\" rx=\"4\" fill=\"#7CCB7A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  spider: "<ellipse cx=\"50\" cy=\"94\" rx=\"34\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M34 56L12 42L6 54M33 64L10 62L4 76M34 72L16 80L14 92M66 56L88 42L94 54M67 64L90 62L96 76M66 72L84 80L86 92\" fill=\"none\" stroke=\"#514168\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"50\" cy=\"62\" r=\"22\" fill=\"#B48CFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"42\" cy=\"58\" r=\"5\" fill=\"#514168\"/><circle cx=\"43.1\" cy=\"56.8\" r=\"1.2\" fill=\"#FFFFFF\"/><circle cx=\"58\" cy=\"58\" r=\"5\" fill=\"#514168\"/><circle cx=\"59.1\" cy=\"56.8\" r=\"1.2\" fill=\"#FFFFFF\"/><ellipse cx=\"35\" cy=\"67\" rx=\"4\" ry=\"2.4\" fill=\"#FF9FC9\" opacity=\".8\"/><ellipse cx=\"65\" cy=\"67\" rx=\"4\" ry=\"2.4\" fill=\"#FF9FC9\" opacity=\".8\"/><path d=\"M45 70q5 4 10 0\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
  camel: "<ellipse cx=\"48\" cy=\"94\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M26 74v18M36 76v16M58 76v16M68 74v18\" fill=\"none\" stroke=\"#514168\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M26 74v17M36 76v15M58 76v15M68 74v17\" fill=\"none\" stroke=\"#E2B87A\" stroke-width=\"4.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M14 72Q14 58 24 54Q28 36 40 52Q46 56 50 50Q58 34 66 54Q74 56 76 46V32Q76 22 86 22Q98 24 97 32Q96 38 86 37Q86 66 72 76Q46 84 22 78Q14 78 14 72Z\" fill=\"#E9C48A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"86\" cy=\"28\" r=\"2.4\" fill=\"#514168\"/><path d=\"M78 24L77 16L83 21Z\" fill=\"#E9C48A\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M34 52Q48 60 60 50L63 66Q46 72 32 66Z\" fill=\"#FF8CC2\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M34 60q14 6 28 0\" fill=\"none\" stroke=\"#FFE066\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
  dragon: "<ellipse cx=\"50\" cy=\"94\" rx=\"32\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M32 62Q8 44 4 66Q12 62 14 70Q20 66 24 74Z\" fill=\"#FFB98A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M68 62Q92 44 96 66Q88 62 86 70Q80 66 76 74Z\" fill=\"#FFB98A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"33\" cy=\"86\" rx=\"10\" ry=\"6.5\" fill=\"#8FDDB8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"67\" cy=\"86\" rx=\"10\" ry=\"6.5\" fill=\"#8FDDB8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"71\" rx=\"21\" ry=\"21\" fill=\"#8FDDB8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"74\" rx=\"12.5\" ry=\"14\" fill=\"#FFF0B8\"/><path d=\"M34 16L30 2L43 12Z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M66 16L70 2L57 12Z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"36\" r=\"24\" fill=\"#8FDDB8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"46\" rx=\"12\" ry=\"8\" fill=\"#C6F2DC\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"46\" cy=\"44\" r=\"1.4\" fill=\"#514168\"/><circle cx=\"54\" cy=\"44\" r=\"1.4\" fill=\"#514168\"/><circle cx=\"41\" cy=\"34\" r=\"3.4\" fill=\"#514168\"/><circle cx=\"42.1\" cy=\"32.8\" r=\"1.2\" fill=\"#FFFFFF\"/><circle cx=\"59\" cy=\"34\" r=\"3.4\" fill=\"#514168\"/><circle cx=\"60.1\" cy=\"32.8\" r=\"1.2\" fill=\"#FFFFFF\"/><ellipse cx=\"34\" cy=\"42\" rx=\"4\" ry=\"2.4\" fill=\"#FF9FC9\" opacity=\".8\"/><ellipse cx=\"66\" cy=\"42\" rx=\"4\" ry=\"2.4\" fill=\"#FF9FC9\" opacity=\".8\"/><ellipse cx=\"29\" cy=\"66\" rx=\"6\" ry=\"10\" fill=\"#8FDDB8\" transform=\"rotate(24 29 66)\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"71\" cy=\"66\" rx=\"6\" ry=\"10\" fill=\"#8FDDB8\" transform=\"rotate(-24 71 66)\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  laptop: "<ellipse cx=\"50\" cy=\"90\" rx=\"42\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"18\" y=\"24\" width=\"64\" height=\"46\" rx=\"5\" fill=\"#C9C3DB\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"23\" y=\"29\" width=\"54\" height=\"36\" rx=\"2\" fill=\"#BFE4FF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"66\" cy=\"39\" r=\"5\" fill=\"#FFE066\"/><path d=\"M24 64L40 46L52 58L60 52L76 64Z\" fill=\"#8FDDB8\"/><path d=\"M28 40l7-7\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" opacity=\".75\"/><path d=\"M8 80L16 70H84L92 80Q92 86 86 86H14Q8 86 8 80Z\" fill=\"#E2DDEE\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"42\" y=\"73\" width=\"16\" height=\"4\" rx=\"2\" fill=\"#A79FC4\"/>",
  television: "<ellipse cx=\"50\" cy=\"93\" rx=\"32\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M42 76h16l4 14H38Z\" fill=\"#A79FC4\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"6\" y=\"20\" width=\"88\" height=\"58\" rx=\"6\" fill=\"#8C7BA6\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"12\" y=\"26\" width=\"76\" height=\"46\" rx=\"2\" fill=\"#BFE4FF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"72\" cy=\"38\" r=\"6\" fill=\"#FFE066\"/><path d=\"M12 72V62Q30 48 46 62Q62 50 88 62V72Z\" fill=\"#8FDDB8\"/><path d=\"M18 42l10-10\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" opacity=\".75\"/>",
  computer: "<ellipse cx=\"50\" cy=\"95\" rx=\"40\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M44 66h12v9H44Z\" fill=\"#A79FC4\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"14\" y=\"18\" width=\"72\" height=\"49\" rx=\"5\" fill=\"#DCD6EC\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"19\" y=\"23\" width=\"62\" height=\"38\" rx=\"2\" fill=\"#BFE4FF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M27 34h22M27 42h32M27 50h16\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"16\" y=\"76\" width=\"68\" height=\"15\" rx=\"4\" fill=\"#EFEAF8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"20.0\" y=\"79.5\" width=\"5.4\" height=\"3.6\" rx=\"1\" fill=\"#B8AED2\"/><rect x=\"27.7\" y=\"79.5\" width=\"5.4\" height=\"3.6\" rx=\"1\" fill=\"#B8AED2\"/><rect x=\"35.4\" y=\"79.5\" width=\"5.4\" height=\"3.6\" rx=\"1\" fill=\"#B8AED2\"/><rect x=\"43.1\" y=\"79.5\" width=\"5.4\" height=\"3.6\" rx=\"1\" fill=\"#B8AED2\"/><rect x=\"50.8\" y=\"79.5\" width=\"5.4\" height=\"3.6\" rx=\"1\" fill=\"#B8AED2\"/><rect x=\"58.5\" y=\"79.5\" width=\"5.4\" height=\"3.6\" rx=\"1\" fill=\"#B8AED2\"/><rect x=\"66.2\" y=\"79.5\" width=\"5.4\" height=\"3.6\" rx=\"1\" fill=\"#B8AED2\"/><rect x=\"73.9\" y=\"79.5\" width=\"5.4\" height=\"3.6\" rx=\"1\" fill=\"#B8AED2\"/><rect x=\"32\" y=\"85\" width=\"36\" height=\"3.4\" rx=\"1.5\" fill=\"#B8AED2\"/>",
  keyboard: "<ellipse cx=\"50\" cy=\"82\" rx=\"42\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"6\" y=\"42\" width=\"88\" height=\"36\" rx=\"6\" fill=\"#DCD6EC\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"11.0\" y=\"48\" width=\"7.4\" height=\"6\" rx=\"1.6\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"20.9\" y=\"48\" width=\"7.4\" height=\"6\" rx=\"1.6\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"30.8\" y=\"48\" width=\"7.4\" height=\"6\" rx=\"1.6\" fill=\"#FFC4DC\" stroke=\"#514168\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"40.7\" y=\"48\" width=\"7.4\" height=\"6\" rx=\"1.6\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"50.6\" y=\"48\" width=\"7.4\" height=\"6\" rx=\"1.6\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"60.5\" y=\"48\" width=\"7.4\" height=\"6\" rx=\"1.6\" fill=\"#BFE4FF\" stroke=\"#514168\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"70.4\" y=\"48\" width=\"7.4\" height=\"6\" rx=\"1.6\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"80.3\" y=\"48\" width=\"7.4\" height=\"6\" rx=\"1.6\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"13.0\" y=\"57\" width=\"7.4\" height=\"6\" rx=\"1.6\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"22.9\" y=\"57\" width=\"7.4\" height=\"6\" rx=\"1.6\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"32.8\" y=\"57\" width=\"7.4\" height=\"6\" rx=\"1.6\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"42.7\" y=\"57\" width=\"7.4\" height=\"6\" rx=\"1.6\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"52.6\" y=\"57\" width=\"7.4\" height=\"6\" rx=\"1.6\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"62.5\" y=\"57\" width=\"7.4\" height=\"6\" rx=\"1.6\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"72.4\" y=\"57\" width=\"7.4\" height=\"6\" rx=\"1.6\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"82\" y=\"57\" width=\"7\" height=\"6\" rx=\"1.6\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"11\" y=\"67\" width=\"9\" height=\"6\" rx=\"1.6\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"24\" y=\"67\" width=\"46\" height=\"6\" rx=\"2\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"74\" y=\"67\" width=\"15\" height=\"6\" rx=\"1.6\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  computermouse: "<ellipse cx=\"50\" cy=\"92\" rx=\"24\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M50 34Q50 16 64 14Q78 12 80 4\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"28\" y=\"32\" width=\"44\" height=\"58\" rx=\"22\" fill=\"#E2DDEE\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 33V56M29 57H71\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"46.5\" y=\"40\" width=\"7\" height=\"12\" rx=\"3.5\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M35 66q1 10 7 14\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" opacity=\".75\"/>",
  phone: "<ellipse cx=\"50\" cy=\"95\" rx=\"24\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"28\" y=\"8\" width=\"44\" height=\"84\" rx=\"8\" fill=\"#8C7BA6\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"33\" y=\"16\" width=\"34\" height=\"66\" rx=\"3\" fill=\"#BFE4FF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"44\" y=\"11\" width=\"12\" height=\"2.6\" rx=\"1.3\" fill=\"#FFFFFF\"/><rect x=\"37.0\" y=\"24\" width=\"7\" height=\"7\" rx=\"2\" fill=\"#FF9FC9\"/><rect x=\"46.4\" y=\"24\" width=\"7\" height=\"7\" rx=\"2\" fill=\"#FFE066\"/><rect x=\"55.8\" y=\"24\" width=\"7\" height=\"7\" rx=\"2\" fill=\"#8FDDB8\"/><rect x=\"37.0\" y=\"35\" width=\"7\" height=\"7\" rx=\"2\" fill=\"#FFB98A\"/><rect x=\"46.4\" y=\"35\" width=\"7\" height=\"7\" rx=\"2\" fill=\"#B48CFF\"/><rect x=\"55.8\" y=\"35\" width=\"7\" height=\"7\" rx=\"2\" fill=\"#FFFFFF\"/><rect x=\"40\" y=\"70\" width=\"20\" height=\"7\" rx=\"3.5\" fill=\"#FFFFFF\"/><circle cx=\"50\" cy=\"87\" r=\"2\" fill=\"#FFFFFF\"/>",
  charger: "<ellipse cx=\"50\" cy=\"94\" rx=\"34\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M38 58V72Q38 88 56 88H74Q90 88 90 74Q90 64 80 64\" fill=\"none\" stroke=\"#514168\" stroke-width=\"6.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M38 58V72Q38 88 56 88H74Q90 88 90 74Q90 64 80 64\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M31 20V8M45 20V8\" fill=\"none\" stroke=\"#A79FC4\" stroke-width=\"4.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"22\" y=\"18\" width=\"32\" height=\"40\" rx=\"7\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M39 27L31 41H38L36 50L46 36H39Z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"66\" y=\"58\" width=\"16\" height=\"12\" rx=\"3\" fill=\"#DCD6EC\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  speaker: "<ellipse cx=\"50\" cy=\"94\" rx=\"26\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"24\" y=\"12\" width=\"52\" height=\"80\" rx=\"9\" fill=\"#B9A5E4\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"32\" r=\"10\" fill=\"#F3EEFB\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"32\" r=\"4\" fill=\"#514168\"/><circle cx=\"50\" cy=\"65\" r=\"18\" fill=\"#F3EEFB\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"65\" r=\"9\" fill=\"#8C7BA6\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M39 60q2-6 8-8\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" opacity=\".75\"/>",
  earbuds: "<ellipse cx=\"50\" cy=\"94\" rx=\"32\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"20\" y=\"48\" width=\"60\" height=\"43\" rx=\"16\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M20 62H80\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"50\" cy=\"76\" r=\"3\" fill=\"#8FDDB8\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M26 40V20Q26 10 36 10Q46 12 44 22Q42 28 35 28V40Q30 44 26 40Z\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M74 40V20Q74 10 64 10Q54 12 56 22Q58 28 65 28V40Q70 44 74 40Z\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  gameconsole: "<ellipse cx=\"50\" cy=\"82\" rx=\"42\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"4\" y=\"32\" width=\"20\" height=\"46\" rx=\"9\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"76\" y=\"32\" width=\"20\" height=\"46\" rx=\"9\" fill=\"#FF8DA1\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"20\" y=\"30\" width=\"60\" height=\"50\" rx=\"4\" fill=\"#8C7BA6\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"26\" y=\"36\" width=\"48\" height=\"38\" rx=\"2\" fill=\"#BFE4FF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M26 74V64Q40 54 52 64Q64 56 74 64V74Z\" fill=\"#8FDDB8\"/><circle cx=\"62\" cy=\"46\" r=\"4.5\" fill=\"#FFE066\"/><circle cx=\"12\" cy=\"46\" r=\"4\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"88\" cy=\"62\" r=\"4\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"88\" cy=\"46\" r=\"2.4\" fill=\"#FFFFFF\"/><circle cx=\"12\" cy=\"62\" r=\"2.4\" fill=\"#FFFFFF\"/>",
  cake: "<ellipse cx=\"50\" cy=\"94\" rx=\"40\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><ellipse cx=\"50\" cy=\"88\" rx=\"40\" ry=\"6\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M20 58H80V84Q50 94 20 84Z\" fill=\"#FFE0B8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M21 71Q50 80 79 71\" fill=\"none\" stroke=\"#FF9FC9\" stroke-width=\"4.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M18 54Q18 42 50 42T82 54V62Q76 70 70 62Q64 72 57 64Q50 74 43 64Q36 72 30 62Q24 70 18 62Z\" fill=\"#FFB3D6\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"32\" cy=\"45\" r=\"4.4\" fill=\"#FF6B8B\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"41\" r=\"4.4\" fill=\"#FF6B8B\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"68\" cy=\"45\" r=\"4.4\" fill=\"#FF6B8B\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M38 52l3 2M60 53l3-2M49 53h3\" fill=\"none\" stroke=\"#FFE066\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
  burger: "<ellipse cx=\"50\" cy=\"94\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M16 74H84Q84 90 72 90H28Q16 90 16 74Z\" fill=\"#F2B867\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"14\" y=\"65\" width=\"72\" height=\"11\" rx=\"5\" fill=\"#9A6240\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M14 62L26 70L38 62L50 71L62 62L74 70L86 62Z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M12 58q6 8 12 0q6 8 13 0q6 8 13 0q6 8 13 0q6 8 13 0q6 8 12 0V54H12Z\" fill=\"#8FD67F\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M15 54Q16 24 50 24T85 54Z\" fill=\"#F2B867\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"36\" cy=\"36\" rx=\"2.6\" ry=\"1.7\" fill=\"#FFF4DC\"/><ellipse cx=\"50\" cy=\"32\" rx=\"2.6\" ry=\"1.7\" fill=\"#FFF4DC\"/><ellipse cx=\"64\" cy=\"37\" rx=\"2.6\" ry=\"1.7\" fill=\"#FFF4DC\"/><ellipse cx=\"43\" cy=\"45\" rx=\"2.6\" ry=\"1.7\" fill=\"#FFF4DC\"/><ellipse cx=\"58\" cy=\"45\" rx=\"2.6\" ry=\"1.7\" fill=\"#FFF4DC\"/><ellipse cx=\"72\" cy=\"47\" rx=\"2.6\" ry=\"1.7\" fill=\"#FFF4DC\"/>",
  hotdog: "<ellipse cx=\"50\" cy=\"84\" rx=\"40\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M10 58Q10 44 24 44H76Q90 44 90 58Q90 80 74 80H26Q10 80 10 58Z\" fill=\"#F2B867\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"4\" y=\"38\" width=\"92\" height=\"22\" rx=\"11\" fill=\"#E8795E\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M14 49q6-8 12 0t12 0t12 0t12 0t12 0t10-1\" fill=\"none\" stroke=\"#FFE066\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
  candy: "<ellipse cx=\"50\" cy=\"82\" rx=\"34\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M28 54L8 38V72Z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M72 54L92 38V72Z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"55\" rx=\"25\" ry=\"20\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M40 38Q32 55 42 73M54 36Q46 55 56 74M66 41Q60 55 66 69\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
  lollipop: "<ellipse cx=\"50\" cy=\"94\" rx=\"16\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M50 60V92\" fill=\"none\" stroke=\"#514168\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M50 60V91\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"50\" cy=\"34\" r=\"27\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 34q6-3 4 5q-8 8-14-3q-2-14 12-15q17 1 16 16q-3 18-22 17q-18-3-19-20\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
  chocolate: "<ellipse cx=\"50\" cy=\"94\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"24\" y=\"10\" width=\"52\" height=\"48\" rx=\"4\" fill=\"#8E5F43\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 11V54M25 25H75M25 40H75\" fill=\"none\" stroke=\"#6B4431\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M20 46L30 52L40 46L50 52L60 46L70 52L80 46V88Q80 92 76 92H24Q20 92 20 88Z\" fill=\"#B48CFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"30\" y=\"64\" width=\"40\" height=\"14\" rx=\"4\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  chipsbag: "<ellipse cx=\"50\" cy=\"94\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M24 12H76L72 24Q80 50 74 78L78 90H22L26 78Q20 50 28 24Z\" fill=\"#FFB066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M28 22H72M27 80H73\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"50\" cy=\"51\" r=\"16\" fill=\"#FFF4DC\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M40 52Q46 40 60 47Q56 60 44 60Z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M31 34q-2 12-1 22\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" opacity=\".75\"/>",
  mango: "<ellipse cx=\"50\" cy=\"94\" rx=\"30\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M56 24q0-8 5-12\" fill=\"none\" stroke=\"#514168\" stroke-width=\"3.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M58 20Q74 8 84 18Q74 28 58 20Z\" fill=\"#8FD67F\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M22 62Q22 36 48 24Q72 18 80 42Q86 72 60 88Q28 94 22 62Z\" fill=\"#FFC04D\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M64 25Q78 30 79 46Q74 40 62 38Q58 30 64 25Z\" fill=\"#FF9F7A\"/><path d=\"M32 58q2-12 12-20\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" opacity=\".75\"/>",
  cucumber: "<ellipse cx=\"50\" cy=\"80\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><g transform=\"rotate(-14 50 56)\"><rect x=\"8\" y=\"42\" width=\"84\" height=\"28\" rx=\"14\" fill=\"#6CC46A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M20 50H78M24 62H82\" fill=\"none\" stroke=\"#A7E8A0\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g>",
  potato: "<ellipse cx=\"50\" cy=\"86\" rx=\"32\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M14 60Q12 38 38 34Q62 24 80 40Q94 58 78 74Q60 88 36 82Q16 80 14 60Z\" fill=\"#E2B87A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M32 50l4 2M54 44l4 1M66 62l4-1M42 68l4 2\" fill=\"none\" stroke=\"#A9793F\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M24 56q3-9 12-12\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" opacity=\".75\"/>",
  onion: "<ellipse cx=\"50\" cy=\"94\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M44 26q-4-10-2-18M50 26V6M56 26q4-10 2-18\" fill=\"none\" stroke=\"#8FD67F\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M50 24Q56 36 72 44Q88 56 76 78Q64 92 50 92T24 78Q12 56 28 44Q44 36 50 24Z\" fill=\"#DDB0E8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 28V90M44 38Q28 60 42 88M56 38Q72 60 58 88\" fill=\"none\" stroke=\"#B57CC8\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
  pepper: "<ellipse cx=\"50\" cy=\"94\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M46 30Q46 14 56 10L60 16Q54 20 55 30Z\" fill=\"#6CC46A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 30Q66 20 78 32Q88 52 74 80Q64 94 56 86Q50 92 44 86Q34 94 26 80Q12 52 22 32Q34 20 50 30Z\" fill=\"#FF7B7B\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 32Q44 58 45 84\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M27 44q-2 12 3 24\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" opacity=\".75\"/>",
  dates: "<ellipse cx=\"50\" cy=\"84\" rx=\"40\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M10 58H90Q88 82 66 82H34Q12 82 10 58Z\" fill=\"#BFE4FF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"26\" cy=\"51\" rx=\"11\" ry=\"7.5\" fill=\"#8E5F43\" transform=\"rotate(-14 26 51)\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M21 49q4-3 8-1\" fill=\"none\" stroke=\"#C99A74\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><ellipse cx=\"48\" cy=\"48\" rx=\"11\" ry=\"7.5\" fill=\"#8E5F43\" transform=\"rotate(8 48 48)\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M43 46q4-3 8-1\" fill=\"none\" stroke=\"#C99A74\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><ellipse cx=\"71\" cy=\"51\" rx=\"11\" ry=\"7.5\" fill=\"#8E5F43\" transform=\"rotate(16 71 51)\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M66 49q4-3 8-1\" fill=\"none\" stroke=\"#C99A74\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><ellipse cx=\"37\" cy=\"40\" rx=\"11\" ry=\"7.5\" fill=\"#8E5F43\" transform=\"rotate(-8 37 40)\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M32 38q4-3 8-1\" fill=\"none\" stroke=\"#C99A74\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><ellipse cx=\"59\" cy=\"38\" rx=\"11\" ry=\"7.5\" fill=\"#8E5F43\" transform=\"rotate(10 59 38)\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M54 36q4-3 8-1\" fill=\"none\" stroke=\"#C99A74\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M9 56H91V62H9Z\" fill=\"#DDF1FD\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  glass: "<ellipse cx=\"50\" cy=\"94\" rx=\"24\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M26 12H74L68 86Q67 92 62 92H38Q33 92 32 86Z\" fill=\"#EAF6FE\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M28.4 38H71.6L67.4 85Q66.6 90.6 62 90.6H38Q33.4 90.6 32.6 85Z\" fill=\"#A9D9FA\"/><ellipse cx=\"50\" cy=\"38\" rx=\"21.6\" ry=\"4\" fill=\"#D4EDFC\"/><path d=\"M36 48l2 28\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" opacity=\".75\"/>",
  table: "<ellipse cx=\"50\" cy=\"94\" rx=\"42\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"14\" y=\"46\" width=\"9\" height=\"46\" rx=\"3\" fill=\"#C98B5A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"77\" y=\"46\" width=\"9\" height=\"46\" rx=\"3\" fill=\"#C98B5A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"20\" y=\"48\" width=\"60\" height=\"10\" rx=\"2\" fill=\"#D9A066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"6\" y=\"36\" width=\"88\" height=\"13\" rx=\"6\" fill=\"#E9B77E\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M16 42h22M48 42h30\" fill=\"none\" stroke=\"#C98B5A\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
  cactus: "<ellipse cx=\"50\" cy=\"94\" rx=\"26\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"38\" y=\"14\" width=\"24\" height=\"56\" rx=\"12\" fill=\"#7CCB7A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M38 50H30Q20 50 20 40V34Q20 28 26 28T32 34V38H38Z\" fill=\"#7CCB7A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M62 44H70Q80 44 80 34V28Q80 22 74 22T68 28V32H62Z\" fill=\"#7CCB7A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M46 26v5M54 34v5M46 44v5M54 52v5\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"50\" cy=\"13\" r=\"5.5\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M30 66H70L65 90Q64 92 62 92H38Q36 92 35 90Z\" fill=\"#FFB98A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"27\" y=\"62\" width=\"46\" height=\"9\" rx=\"4\" fill=\"#FFCDA8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  candle: "<ellipse cx=\"50\" cy=\"94\" rx=\"26\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"30\" y=\"42\" width=\"40\" height=\"50\" rx=\"7\" fill=\"#FFD3E6\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"43\" rx=\"20\" ry=\"5.5\" fill=\"#FFF0F7\" stroke=\"#514168\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 42V30\" fill=\"none\" stroke=\"#514168\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"36\" y=\"62\" width=\"28\" height=\"16\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 74q-7-5-4-8t4 1q2-4 4-1t-4 8z\" fill=\"#FF8CB8\"/>",
  suitcase: "<ellipse cx=\"50\" cy=\"94\" rx=\"34\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M38 28V14Q38 10 42 10H58Q62 10 62 14V28\" fill=\"none\" stroke=\"#514168\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"16\" y=\"26\" width=\"68\" height=\"60\" rx=\"9\" fill=\"#FFB3A0\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M30 27V85M70 27V85\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"40\" y=\"50\" width=\"20\" height=\"12\" rx=\"3\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"28\" cy=\"90\" r=\"3.6\" fill=\"#514168\"/><circle cx=\"72\" cy=\"90\" r=\"3.6\" fill=\"#514168\"/><path d=\"M22 36v14\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" opacity=\".75\"/>",
  wallet: "<ellipse cx=\"50\" cy=\"86\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M18 32H76L80 26Q82 22 76 22H26Q14 22 14 34V74Q14 82 22 82H80Q86 82 86 76V40Q86 32 80 32Z\" fill=\"#C98B5A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M62 48H88V64H62Q56 64 56 56T62 48Z\" fill=\"#E9B77E\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"66\" cy=\"56\" r=\"3\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M20 40H50\" fill=\"none\" stroke=\"#9A6240\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
  money: "<ellipse cx=\"50\" cy=\"82\" rx=\"40\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"12\" y=\"32\" width=\"80\" height=\"40\" rx=\"5\" fill=\"#8FD6A4\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"6\" y=\"40\" width=\"80\" height=\"40\" rx=\"5\" fill=\"#B7EBC6\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"46\" cy=\"60\" r=\"11\" fill=\"#EAFBEF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M46 54v12M42 60h8\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"17\" cy=\"49\" r=\"2.6\" fill=\"#6CC46A\"/><circle cx=\"75\" cy=\"71\" r=\"2.6\" fill=\"#6CC46A\"/>",
  stick: "<ellipse cx=\"50\" cy=\"84\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M8 76L62 40L58 26L64 24L70 35L90 20L94 26L76 40L78 52L72 54L68 45L12 83Z\" fill=\"#A9764A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M24 70l12-8M46 56l8-5\" fill=\"none\" stroke=\"#7A4E34\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
  ladder: "<ellipse cx=\"50\" cy=\"94\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M32 92L40 8M68 92L60 8\" fill=\"none\" stroke=\"#514168\" stroke-width=\"8.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M37 32H63M35 48H65M34 64H66M33 80H67\" fill=\"none\" stroke=\"#514168\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M32 91L40 9M68 91L60 9\" fill=\"none\" stroke=\"#FFE066\" stroke-width=\"4.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M37 32H63M35 48H65M34 64H66M33 80H67\" fill=\"none\" stroke=\"#FFE066\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
  can: "<ellipse cx=\"50\" cy=\"94\" rx=\"24\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M28 18Q28 12 50 12T72 18L74 26V82Q74 92 50 92T26 82V26Z\" fill=\"#FF8DA1\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"18\" rx=\"22\" ry=\"6\" fill=\"#E2DDEE\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"54\" cy=\"17\" rx=\"6\" ry=\"2\" fill=\"#A79FC4\" stroke=\"#514168\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M27 44Q50 54 73 40M27 66Q50 76 73 62\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M33 34v40\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" opacity=\".75\"/>",
  sandals: "<ellipse cx=\"50\" cy=\"94\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><g transform=\"translate(-3 0)\"><path d=\"M14 22Q12 8 26 8T40 24Q42 38 38 54Q42 92 27 92T14 54Q10 38 14 22Z\" fill=\"#FFD39A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M26 22L15 44M26 22L39 44\" fill=\"none\" stroke=\"#FF8CC2\" stroke-width=\"5.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"26\" cy=\"21\" r=\"3\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g><g transform=\"translate(48 0)\"><path d=\"M14 22Q12 8 26 8T40 24Q42 38 38 54Q42 92 27 92T14 54Q10 38 14 22Z\" fill=\"#FFD39A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M26 22L15 44M26 22L39 44\" fill=\"none\" stroke=\"#FF8CC2\" stroke-width=\"5.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"26\" cy=\"21\" r=\"3\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g>",
  skirt: "<ellipse cx=\"50\" cy=\"94\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M34 24H66L88 82Q70 92 50 90T12 82Z\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"32\" y=\"16\" width=\"36\" height=\"11\" rx=\"4\" fill=\"#FF6FA8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M42 30L34 86M50 30V88M58 30L66 86\" fill=\"none\" stroke=\"#FF6FA8\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"50\" cy=\"21.5\" r=\"2.4\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  tie: "<ellipse cx=\"50\" cy=\"94\" rx=\"14\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M42 10H58L62 22L55 30H45L38 22Z\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M45 30H55L64 76L50 92L36 76Z\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M41 58l16-14M39 72l22-19M46 84l16-14\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
  pen: "<ellipse cx=\"50\" cy=\"94\" rx=\"30\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><g transform=\"rotate(38 50 50)\"><path d=\"M44 78H56L50 94Z\" fill=\"#E2DDEE\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"42\" y=\"24\" width=\"16\" height=\"55\" rx=\"3\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"41\" y=\"6\" width=\"18\" height=\"24\" rx=\"5\" fill=\"#4F8FD0\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M61 10V28\" fill=\"none\" stroke=\"#514168\" stroke-width=\"3.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M47 38v30\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" opacity=\".75\"/></g>",
  highlighter: "<ellipse cx=\"50\" cy=\"94\" rx=\"24\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"38\" y=\"12\" width=\"24\" height=\"20\" rx=\"4\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M36 36H64V84Q64 92 56 92H44Q36 92 36 84Z\" fill=\"#FFF3A8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"33\" y=\"28\" width=\"34\" height=\"12\" rx=\"4\" fill=\"#FFD23F\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"41\" y=\"50\" width=\"18\" height=\"26\" rx=\"3\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M45 58h10M45 66h7\" fill=\"none\" stroke=\"#FFD23F\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
  lipstick: "<ellipse cx=\"50\" cy=\"94\" rx=\"18\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M41 40V18Q50 6 59 12V40Z\" fill=\"#FF6B9A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"38\" y=\"36\" width=\"24\" height=\"16\" rx=\"2\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"33\" y=\"50\" width=\"34\" height=\"42\" rx=\"5\" fill=\"#B48CFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M40 58v24\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" opacity=\".75\"/>",
  nailpolish: "<ellipse cx=\"50\" cy=\"94\" rx=\"22\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M42 10H58L61 48H39Z\" fill=\"#8C7BA6\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M30 60Q30 48 42 48H58Q70 48 70 60V82Q70 92 60 92H40Q30 92 30 82Z\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M38 60q-1 10 0 20\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" opacity=\".75\"/>",
  gift: "<ellipse cx=\"50\" cy=\"94\" rx=\"34\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"18\" y=\"42\" width=\"64\" height=\"50\" rx=\"4\" fill=\"#B9E3FF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"13\" y=\"32\" width=\"74\" height=\"16\" rx=\"4\" fill=\"#8CCBFA\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"43\" y=\"32\" width=\"14\" height=\"60\" rx=\"0\" fill=\"#FF8CC2\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 32Q28 34 26 20Q30 8 50 32Z\" fill=\"#FFB3D6\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 32Q72 34 74 20Q70 8 50 32Z\" fill=\"#FFB3D6\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"31\" r=\"5\" fill=\"#FF8CC2\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  prayermat: "<ellipse cx=\"50\" cy=\"94\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"24\" y=\"10\" width=\"52\" height=\"78\" rx=\"3\" fill=\"#7CC9A8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"30\" y=\"16\" width=\"40\" height=\"66\" rx=\"2\" fill=\"#F6E3B4\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M36 78V44Q36 34 50 24Q64 34 64 44V78Z\" fill=\"#5FB694\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"44\" r=\"5\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M27 88v5M34 88v5M41 88v5M48 88v5M55 88v5M62 88v5M69 88v5M73 88v5M27 10V5M34 10V5M41 10V5M48 10V5M55 10V5M62 10V5M69 10V5M73 10V5\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
  dallah: "<ellipse cx=\"48\" cy=\"94\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M66 46Q90 40 86 62Q82 78 64 78\" fill=\"none\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M36 40Q18 36 8 22Q10 40 30 58Z\" fill=\"#F2C24B\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M36 34H62Q60 50 68 62Q76 80 66 92H32Q22 80 30 62Q38 50 36 34Z\" fill=\"#FFD566\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M34 34Q38 20 49 18Q60 20 64 34Z\" fill=\"#F2C24B\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"49\" cy=\"13\" r=\"4.5\" fill=\"#FFD566\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M31 66Q49 74 67 66\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"49\" cy=\"79\" r=\"4\" fill=\"#FF8CC2\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  excavator: "<ellipse cx=\"46\" cy=\"94\" rx=\"42\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M56 46L74 18L90 40\" fill=\"none\" stroke=\"#514168\" stroke-width=\"10\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M56 46L74 18L90 40\" fill=\"none\" stroke=\"#FFC93C\" stroke-width=\"5.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M82 40H98L96 58Q84 62 80 50Z\" fill=\"#A79FC4\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M14 66V46Q14 42 18 42H28L32 24H54V66Z\" fill=\"#FFD966\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M36 30H49V46H34Z\" fill=\"#BFE4FF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"8\" y=\"68\" width=\"56\" height=\"22\" rx=\"11\" fill=\"#8C7BA6\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"20\" cy=\"79\" r=\"5.5\" fill=\"#E2DDEE\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"36\" cy=\"79\" r=\"4\" fill=\"#E2DDEE\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"52\" cy=\"79\" r=\"5.5\" fill=\"#E2DDEE\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  motorcycle: "<ellipse cx=\"50\" cy=\"94\" rx=\"44\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M24 76L40 54H62L76 76M66 34L76 76M58 30H70\" fill=\"none\" stroke=\"#514168\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M34 56Q34 42 48 42Q60 38 66 50L58 66H42Z\" fill=\"#FF7B7B\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M12 46Q24 40 38 46L36 54H18Z\" fill=\"#8C7BA6\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"22\" cy=\"76\" r=\"15\" fill=\"#6B5A80\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"78\" cy=\"76\" r=\"15\" fill=\"#6B5A80\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"22\" cy=\"76\" r=\"6.5\" fill=\"#E2DDEE\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"78\" cy=\"76\" r=\"6.5\" fill=\"#E2DDEE\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"72\" cy=\"40\" r=\"4.5\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  drone: "<ellipse cx=\"50\" cy=\"88\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M50 54L18 36M50 54L82 36M40 62L30 80M60 62L70 80M24 80H36M64 80H76\" fill=\"none\" stroke=\"#514168\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><ellipse cx=\"18\" cy=\"33\" rx=\"16\" ry=\"4\" fill=\"#BFE4FF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"82\" cy=\"33\" rx=\"16\" ry=\"4\" fill=\"#BFE4FF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"54\" rx=\"20\" ry=\"13\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"57\" r=\"6\" fill=\"#8C7BA6\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"51.5\" cy=\"55.5\" r=\"1.8\" fill=\"#FFFFFF\"/>",
  tiles: "<ellipse cx=\"50\" cy=\"94\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"12\" y=\"52\" width=\"38\" height=\"38\" rx=\"3\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"17\" y=\"57\" width=\"28\" height=\"28\" rx=\"2\" fill=\"#BFE4FF\" stroke=\"#514168\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"50\" y=\"52\" width=\"38\" height=\"38\" rx=\"3\" fill=\"#8FD67F\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"55\" y=\"57\" width=\"28\" height=\"28\" rx=\"2\" fill=\"#CDF2C2\" stroke=\"#514168\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M12 50L31 14L50 50Z\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M21 45L31 26L41 45Z\" fill=\"#FFD6E8\" stroke=\"#514168\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 50L69 14L88 50Z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M59 45L69 26L79 45Z\" fill=\"#FFF3B8\" stroke=\"#514168\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  violin: "<ellipse cx=\"50\" cy=\"94\" rx=\"24\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><g transform=\"rotate(14 50 50)\"><rect x=\"46.5\" y=\"4\" width=\"7\" height=\"34\" rx=\"2\" fill=\"#7A4E34\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 34Q68 32 68 46Q62 52 64 58Q74 66 70 80Q64 92 50 92T30 80Q26 66 36 58Q38 52 32 46Q32 32 50 34Z\" fill=\"#D98B4F\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M48 8V80M52 8V80\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"43\" y=\"66\" width=\"14\" height=\"4\" rx=\"1\" fill=\"#7A4E34\" stroke=\"#514168\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M40 58q-3 6 0 10M60 58q3 6 0 10\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g>",
  cloth: "<ellipse cx=\"50\" cy=\"86\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M8 66Q12 46 28 50Q34 34 50 42Q66 32 74 48Q92 46 92 66Q92 82 72 82Q58 88 46 82Q30 88 20 80Q8 78 8 66Z\" fill=\"#E8DFF5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M28 52q8 8 6 20M50 44q-4 12 6 22M74 50q-8 6-6 18M20 68q8-2 12 4\" fill=\"none\" stroke=\"#B8AED2\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
  plasticbox: "<ellipse cx=\"50\" cy=\"88\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M12 44H88L82 80Q81 86 76 86H24Q19 86 18 80Z\" fill=\"#DDF1FD\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"8\" y=\"34\" width=\"84\" height=\"12\" rx=\"5\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M24 54l3 20\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" opacity=\".75\"/><rect x=\"40\" y=\"52\" width=\"20\" height=\"12\" rx=\"3\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  paintpalette: "<ellipse cx=\"50\" cy=\"90\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M50 22C78 22 94 38 92 56C90 70 78 72 70 69C62 66 58 72 62 78C65 84 58 88 48 87C22 86 7 72 8 53C9 34 28 22 50 22Z\" fill=\"#F6D8B4\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"25\" cy=\"46\" r=\"7\" fill=\"#FF9F9F\" stroke=\"#514168\" stroke-width=\"1.8\"/><path d=\"M21.5 45.0Q22.2 41.8 25.4 41.8\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><circle cx=\"41\" cy=\"34\" r=\"7\" fill=\"#FFB98A\" stroke=\"#514168\" stroke-width=\"1.8\"/><path d=\"M37.5 33.0Q38.2 29.8 41.4 29.8\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><circle cx=\"59\" cy=\"33\" r=\"7\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"1.8\"/><path d=\"M55.5 31.9Q56.2 28.8 59.4 28.8\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><circle cx=\"75\" cy=\"43\" r=\"7\" fill=\"#6CC46A\" stroke=\"#514168\" stroke-width=\"1.8\"/><path d=\"M71.5 42.0Q72.2 38.8 75.3 38.8\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><circle cx=\"78\" cy=\"58\" r=\"6\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"1.8\"/><path d=\"M75.0 57.1Q75.6 54.4 78.3 54.4\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><circle cx=\"23\" cy=\"64\" r=\"7\" fill=\"#B48CFF\" stroke=\"#514168\" stroke-width=\"1.8\"/><path d=\"M19.5 63.0Q20.2 59.8 23.4 59.8\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><circle cx=\"39\" cy=\"74\" r=\"6.5\" fill=\"#FF8CC2\" stroke=\"#514168\" stroke-width=\"1.8\"/><path d=\"M35.8 73.0Q36.4 70.1 39.3 70.1\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"55\" rx=\"9\" ry=\"7\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\"/>",
  brushjar: "<ellipse cx=\"50\" cy=\"95\" rx=\"30\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><g transform=\"translate(40 74) rotate(-24)\"><path d=\"M-2.6 0L-2 -34H2L2.6 0Z\" fill=\"#FFB98A\" stroke=\"#514168\" stroke-width=\"2\"/><rect x=\"-3\" y=\"-42\" width=\"6\" height=\"9\" fill=\"#E2DBE9\" stroke=\"#514168\" stroke-width=\"2\"/><path d=\"M-3.6 -42Q-5 -52 0 -58Q5 -52 3.6 -42Z\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\"/></g><g transform=\"translate(61 74) rotate(25)\"><path d=\"M-2.6 0L-2 -34H2L2.6 0Z\" fill=\"#A7E8C6\" stroke=\"#514168\" stroke-width=\"2\"/><rect x=\"-3\" y=\"-42\" width=\"6\" height=\"9\" fill=\"#E2DBE9\" stroke=\"#514168\" stroke-width=\"2\"/><path d=\"M-3.6 -42Q-5 -52 0 -58Q5 -52 3.6 -42Z\" fill=\"#FF7EB8\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\"/></g><g transform=\"translate(46 70) rotate(-7)\"><path d=\"M-2.6 0L-2 -34H2L2.6 0Z\" fill=\"#F2B640\" stroke=\"#514168\" stroke-width=\"2\"/><rect x=\"-3\" y=\"-42\" width=\"6\" height=\"9\" fill=\"#E2DBE9\" stroke=\"#514168\" stroke-width=\"2\"/><path d=\"M-3.6 -42Q-5 -52 0 -58Q5 -52 3.6 -42Z\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\"/></g><g transform=\"translate(55 72) rotate(9)\"><path d=\"M-2.6 0L-2 -34H2L2.6 0Z\" fill=\"#DCC6F5\" stroke=\"#514168\" stroke-width=\"2\"/><rect x=\"-3\" y=\"-42\" width=\"6\" height=\"9\" fill=\"#E2DBE9\" stroke=\"#514168\" stroke-width=\"2\"/><path d=\"M-3.6 -42Q-5 -52 0 -58Q5 -52 3.6 -42Z\" fill=\"#6CC46A\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\"/></g><path d=\"M29 56H71V84Q71 94 61 94H39Q29 94 29 84Z\" fill=\"#DDF1FD\" fill-opacity=\".82\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M30.5 70H69.5V84Q69.5 92.6 61 92.6H39Q30.5 92.6 30.5 84Z\" fill=\"#A9D9FA\" opacity=\".75\"/><rect x=\"26\" y=\"52\" width=\"48\" height=\"8\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M37 66v17\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\"/>",
  sketchpad: "<ellipse cx=\"50\" cy=\"90\" rx=\"40\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"14\" y=\"24\" width=\"76\" height=\"62\" rx=\"4\" fill=\"#DCC6F5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"16\" y=\"20\" width=\"74\" height=\"61\" rx=\"3\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M52 72Q52 56 56 44\" fill=\"none\" stroke=\"#6CC46A\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M53 62Q40 62 36 51Q50 49 53 62ZM54 56Q67 58 72 47Q58 44 54 56Z\" fill=\"#A7E8C6\" stroke=\"#514168\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><g stroke=\"#514168\" stroke-width=\"1.6\"><circle cx=\"50\" cy=\"35\" r=\"5.5\" fill=\"#FF9FC9\"/><circle cx=\"62\" cy=\"35\" r=\"5.5\" fill=\"#FF9FC9\"/><circle cx=\"52\" cy=\"43\" r=\"5.5\" fill=\"#FFB3D6\"/><circle cx=\"61\" cy=\"43\" r=\"5.5\" fill=\"#FFB3D6\"/><circle cx=\"56\" cy=\"30\" r=\"5.5\" fill=\"#FFB3D6\"/><circle cx=\"56.5\" cy=\"37.5\" r=\"4.4\" fill=\"#FFE066\"/></g><path d=\"M22 28H11\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M22 37H11\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M22 46H11\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M22 55H11\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M22 64H11\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M22 73H11\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linecap=\"round\"/>",
  paintset: "<ellipse cx=\"50\" cy=\"88\" rx=\"42\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M14 24H86L90 48H10Z\" fill=\"#F3EEF9\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M22 31h20M48 31h12\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\"/><rect x=\"8\" y=\"46\" width=\"84\" height=\"38\" rx=\"6\" fill=\"#E2DBE9\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"14.0\" y=\"53\" width=\"10\" height=\"13\" rx=\"3\" fill=\"#FF9F9F\" stroke=\"#514168\" stroke-width=\"1.8\"/><rect x=\"26.2\" y=\"53\" width=\"10\" height=\"13\" rx=\"3\" fill=\"#FFB98A\" stroke=\"#514168\" stroke-width=\"1.8\"/><rect x=\"38.4\" y=\"53\" width=\"10\" height=\"13\" rx=\"3\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"1.8\"/><rect x=\"50.6\" y=\"53\" width=\"10\" height=\"13\" rx=\"3\" fill=\"#6CC46A\" stroke=\"#514168\" stroke-width=\"1.8\"/><rect x=\"62.8\" y=\"53\" width=\"10\" height=\"13\" rx=\"3\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"1.8\"/><rect x=\"75.0\" y=\"53\" width=\"10\" height=\"13\" rx=\"3\" fill=\"#B48CFF\" stroke=\"#514168\" stroke-width=\"1.8\"/><rect x=\"16\" y=\"72\" width=\"52\" height=\"5\" rx=\"2.5\" fill=\"#FFB98A\" stroke=\"#514168\" stroke-width=\"1.8\"/><path d=\"M68 71.5Q80 70 84 74.5Q80 79 68 77.5Z\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>"
};
var ANIMATION_DRAWINGS = {
  sock: "<ellipse cx=\"50\" cy=\"94\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M35 12h28v44c0 6 2 10 8 14l11 7c9 6 5 20-8 18c-5 0-10-2-14-6L35 76c-6-5-8-10-8-18V12z\" fill=\"#FFB3D6\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"33\" y=\"10\" width=\"32\" height=\"13\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M35 28h28M35 38h28M35 48h28\" stroke=\"#FFFFFF\" stroke-width=\"4\" opacity=\".65\"/><path d=\"M27 56q9-3 15 4t-3 16\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M68 74q13 3 12 18q-10 3-17-3q-3-9 5-15z\" fill=\"#FF7EB8\" stroke=\"#514168\" stroke-width=\"2\"/><path d=\"M40 13v7M49 13v7M58 13v7\" stroke=\"#E2DBE9\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>",
  ball: "<ellipse cx=\"50\" cy=\"93\" rx=\"33\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><circle cx=\"50\" cy=\"54\" r=\"36\" fill=\"#FFE58F\"/><path d=\"M50 18A36 36 0 0 0 50 90C30 74 30 34 50 18z\" fill=\"#7CC4F8\"/><path d=\"M50 18A36 36 0 0 1 50 90C70 74 70 34 50 18z\" fill=\"#FF9FC9\"/><path d=\"M50 18C30 34 30 74 50 90M50 18C70 34 70 74 50 90\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M18 46q32 18 64 0\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2\" opacity=\".35\"/><circle cx=\"50\" cy=\"54\" r=\"36\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"54\" r=\"8\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M27 32q8-9 17-11\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4.5\" stroke-linecap=\"round\" opacity=\".88\"/>",
  book: "<ellipse cx=\"50\" cy=\"94\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M12 28l38 9v52l-38-9z\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M88 28l-38 9v52l38-9z\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M17 24l33 9l33-9v50l-33 9l-33-9z\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 33v50\" stroke=\"#514168\" stroke-width=\"2.2\"/><path d=\"M23 36l20 5M23 45l20 5M23 54l16 4\" stroke=\"#B6C6DC\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><path d=\"M58 40l18-4M58 49l18-4\" stroke=\"#B6C6DC\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><rect x=\"59\" y=\"55\" width=\"16\" height=\"15\" rx=\"3\" fill=\"#FFE066\" transform=\"rotate(-11 67 62)\" stroke=\"#514168\" stroke-width=\"1.8\"/><path d=\"M44 82l-3 11l5-3l5 3l-2-11\" fill=\"#FF7EB8\" stroke=\"#514168\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>",
  spoon: "<ellipse cx=\"50\" cy=\"94\" rx=\"24\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M45 87l2.5-41h5L55 87q0 6-5 6t-5-6z\" fill=\"#DCE4F0\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"28\" rx=\"15\" ry=\"20\" fill=\"#DCE4F0\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"29\" rx=\"9\" ry=\"13\" fill=\"#BAC8DA\"/><path d=\"M43 19q3-6 8-7\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><path d=\"M49.5 55v28\" stroke=\"#FFFFFF\" stroke-width=\"2.6\" stroke-linecap=\"round\" opacity=\".85\"/>",
  bowl: "<ellipse cx=\"50\" cy=\"93\" rx=\"34\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M35 88h30l-4 5H39z\" fill=\"#7ED4A8\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M12 46h76c0 27-17 44-38 44S12 73 12 46z\" fill=\"#9CE8C4\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M15 58h70M19 70h62\" stroke=\"#FFFFFF\" stroke-width=\"3.4\" stroke-dasharray=\"6 6\" opacity=\".8\"/><ellipse cx=\"50\" cy=\"46\" rx=\"38\" ry=\"9\" fill=\"#DDF8EB\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M22 61q5 14 17 19\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.6\" stroke-linecap=\"round\" opacity=\".75\"/>",
  plate: "<ellipse cx=\"50\" cy=\"92\" rx=\"42\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><ellipse cx=\"50\" cy=\"68\" rx=\"44\" ry=\"20\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"66\" rx=\"36\" ry=\"15\" fill=\"none\" stroke=\"#FF9FC9\" stroke-width=\"2.8\" stroke-dasharray=\"4 4\"/><ellipse cx=\"50\" cy=\"65\" rx=\"26\" ry=\"10.5\" fill=\"#FFF7FB\" stroke=\"#DCC6F5\" stroke-width=\"2.2\"/><path d=\"M20 59q11-7 23-8\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.4\" stroke-linecap=\"round\" opacity=\".95\"/>",
  pillow: "<ellipse cx=\"50\" cy=\"92\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M11 40q-4-15 11-15q28 5 56 0q15 0 11 15q-4 17 0 34q4 15-11 15q-28-5-56 0q-15 0-11-15q4-17 0-34z\" fill=\"#E3D2FA\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M17 32q28 4 66 0l-1 49q-28-4-64 0z\" fill=\"none\" stroke=\"#B79BE0\" stroke-width=\"2.2\" stroke-dasharray=\"4 4\"/><path d=\"M22 36q12-2 26-2\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.5\" stroke-linecap=\"round\" opacity=\".75\"/><path d=\"M50 51c-4-5-12-1-7 6l7 7 7-7c5-7-3-11-7-6z\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  teddy: "<ellipse cx=\"50\" cy=\"94\" rx=\"34\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><circle cx=\"26\" cy=\"21\" r=\"10.5\" fill=\"#D9A066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"74\" cy=\"21\" r=\"10.5\" fill=\"#D9A066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"26\" cy=\"21\" r=\"5.2\" fill=\"#F6D8B4\"/><circle cx=\"74\" cy=\"21\" r=\"5.2\" fill=\"#F6D8B4\"/><ellipse cx=\"26\" cy=\"79\" rx=\"9.5\" ry=\"10.5\" fill=\"#D9A066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"74\" cy=\"79\" rx=\"9.5\" ry=\"10.5\" fill=\"#D9A066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"26\" cy=\"80\" r=\"4.8\" fill=\"#FFB3D6\"/><circle cx=\"74\" cy=\"80\" r=\"4.8\" fill=\"#FFB3D6\"/><ellipse cx=\"50\" cy=\"72\" rx=\"23\" ry=\"20\" fill=\"#D9A066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"74\" rx=\"13\" ry=\"11.5\" fill=\"#F6D8B4\"/><ellipse cx=\"26\" cy=\"61\" rx=\"8\" ry=\"6\" transform=\"rotate(-24 26 61)\" fill=\"#D9A066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"74\" cy=\"61\" rx=\"8\" ry=\"6\" transform=\"rotate(24 74 61)\" fill=\"#D9A066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"36\" r=\"21\" fill=\"#D9A066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"43\" rx=\"10.5\" ry=\"7.8\" fill=\"#F6D8B4\"/><circle cx=\"42\" cy=\"32.5\" r=\"3\" fill=\"#514168\"/><circle cx=\"58\" cy=\"32.5\" r=\"3\" fill=\"#514168\"/><circle cx=\"43\" cy=\"31.5\" r=\"1.1\" fill=\"#FFFFFF\"/><circle cx=\"59\" cy=\"31.5\" r=\"1.1\" fill=\"#FFFFFF\"/><ellipse cx=\"35.5\" cy=\"40.5\" rx=\"4\" ry=\"2.4\" fill=\"#FF9FC9\" opacity=\".72\"/><ellipse cx=\"64.5\" cy=\"40.5\" rx=\"4\" ry=\"2.4\" fill=\"#FF9FC9\" opacity=\".72\"/><ellipse cx=\"50\" cy=\"40.5\" rx=\"3.8\" ry=\"2.8\" fill=\"#514168\"/><path d=\"M46 46.5q4 3.5 8 0\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M41 56l9 5 9-5-9-3.5z\" fill=\"#FF7EB8\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\"/><circle cx=\"50\" cy=\"57.5\" r=\"2.6\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"1.4\"/>",
  block: "<ellipse cx=\"50\" cy=\"94\" rx=\"34\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M18 36l32-15 32 15v42L50 93 18 78z\" fill=\"#FFD8BC\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M18 36l32 15 32-15l-32-15z\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 51v42l32-15V36z\" fill=\"#C7E8FF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 51v42L18 78V36z\" fill=\"#FFD2E6\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"34\" y=\"75\" text-anchor=\"middle\" font-family=\"Fredoka, Nunito, sans-serif\" font-weight=\"700\" font-size=\"22\" fill=\"#D94E87\">A</text><text x=\"66\" y=\"75\" text-anchor=\"middle\" font-family=\"Fredoka, Nunito, sans-serif\" font-weight=\"700\" font-size=\"22\" fill=\"#3B82C4\">B</text><path d=\"M50 28l2.5 5 5.5.8-4 3.8 1 5.4-5-2.6-5 2.6 1-5.4-4-3.8 5.5-.8z\" fill=\"#FF9FC9\" opacity=\".9\"/>",
  brick: "<ellipse cx=\"50\" cy=\"94\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"10\" y=\"44\" width=\"80\" height=\"46\" rx=\"6\" fill=\"#FF8DA1\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"10\" y=\"78\" width=\"80\" height=\"12\" rx=\"4\" fill=\"#F06D86\" opacity=\".45\"/><rect x=\"15\" y=\"30\" width=\"18\" height=\"14\" rx=\"4\" fill=\"#FFB3C1\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M19 34h10\" stroke=\"#FFFFFF\" stroke-width=\"2\" stroke-linecap=\"round\" opacity=\".75\"/><rect x=\"41\" y=\"30\" width=\"18\" height=\"14\" rx=\"4\" fill=\"#FFB3C1\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M45 34h10\" stroke=\"#FFFFFF\" stroke-width=\"2\" stroke-linecap=\"round\" opacity=\".75\"/><rect x=\"67\" y=\"30\" width=\"18\" height=\"14\" rx=\"4\" fill=\"#FFB3C1\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M71 34h10\" stroke=\"#FFFFFF\" stroke-width=\"2\" stroke-linecap=\"round\" opacity=\".75\"/><path d=\"M18 53v24\" stroke=\"#FFFFFF\" stroke-width=\"3.6\" stroke-linecap=\"round\" opacity=\".65\"/>",
  paper: "<ellipse cx=\"50\" cy=\"94\" rx=\"32\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M24 12h38l18 18v60q0 3-3 3H24q-3 0-3-3V15q0-3 3-3z\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M62 12v15q0 3 3 3h15z\" fill=\"#E8E1F4\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M31 44h36M31 55h36M31 66h36M31 77h24\" stroke=\"#C9BFE0\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M32 28l5 5l8-8\" fill=\"none\" stroke=\"#7DE0B8\" stroke-width=\"3.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
  paperball: "<ellipse cx=\"50\" cy=\"93\" rx=\"30\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M50 18l19 6l14 19l-3 22l-16 19l-21 6l-18-9l-10-18l3-21l14-18z\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 20l17 6l13 17l-3 20l-14 17l-17 4l9-24l-5-16z\" fill=\"#F0EAF8\"/><path d=\"M35 32l15 15l19-19M50 47l-7 23l24 4M26 55l17 15M50 47l29-5\" fill=\"none\" stroke=\"#B6AACF\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M27 36l8-6\" stroke=\"#FFFFFF\" stroke-width=\"3.4\" stroke-linecap=\"round\"/>",
  box: "<ellipse cx=\"50\" cy=\"94\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M16 42h68v48H16z\" fill=\"#E8B87A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M16 42L6 28h34l10 14zM84 42l10-14H60L50 42z\" fill=\"#F4CFA0\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M44 42v22l6-4l6 4V42z\" fill=\"#FFF1CF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M24 76h18M24 82h12\" stroke=\"#B87A3A\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><path d=\"M68 62l5-5l5 5M73 57v14\" fill=\"none\" stroke=\"#B87A3A\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
  bottle: "<ellipse cx=\"50\" cy=\"94\" rx=\"24\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"40\" y=\"7\" width=\"20\" height=\"11\" rx=\"3\" fill=\"#5BA8F0\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M41 18h18v7c9 4 13 13 13 24v37q0 6-6 6H34q-6 0-6-6V49c0-11 4-20 13-24z\" fill=\"#DCF3FF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M29 53h42v22H29z\" fill=\"#9CE8C4\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M35 61q8-4 15 0t15 0\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M36 33q-3 7-3 14\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.6\" stroke-linecap=\"round\" opacity=\".9\"/>",
  toycar: "<ellipse cx=\"50\" cy=\"93\" rx=\"42\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M10 77V59q0-6 6-8l12-2l11-18h26l11 18l8 2q6 2 6 8v18z\" fill=\"#FF8DA1\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M11 65h78v6H11z\" fill=\"#FFE066\"/><path d=\"M41 36h10v15H31zM57 36h7l8 15H57z\" fill=\"#DCF3FF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M37 40l6 6M62 40l6 6\" stroke=\"#FFFFFF\" stroke-width=\"2.4\" stroke-linecap=\"round\" opacity=\".85\"/><circle cx=\"28\" cy=\"79\" r=\"10.5\" fill=\"#514168\"/><circle cx=\"72\" cy=\"79\" r=\"10.5\" fill=\"#514168\"/><circle cx=\"28\" cy=\"79\" r=\"5\" fill=\"#E6E1F0\"/><circle cx=\"72\" cy=\"79\" r=\"5\" fill=\"#E6E1F0\"/><circle cx=\"87\" cy=\"60\" r=\"3.6\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"1.6\"/><rect x=\"10\" y=\"59\" width=\"6\" height=\"6\" rx=\"2\" fill=\"#FFFFFF\" opacity=\".75\"/>",
  crayon: "<ellipse cx=\"50\" cy=\"94\" rx=\"18\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><g transform=\"rotate(14 50 52)\"><path d=\"M38 89V34h24v55q0 4-4 4H42q-4 0-4-4z\" fill=\"#7DE0B8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M38 34l7-20q5-8 10 0l7 20z\" fill=\"#59C498\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M38 48h24v28H38z\" fill=\"#FFFFFF\" opacity=\".85\"/><path d=\"M38 48h24M38 76h24\" stroke=\"#514168\" stroke-width=\"2.2\"/><ellipse cx=\"50\" cy=\"62\" rx=\"7\" ry=\"10\" fill=\"#59C498\" opacity=\".4\"/><path d=\"M44 26l4-10\" stroke=\"#FFFFFF\" stroke-width=\"2.4\" stroke-linecap=\"round\" opacity=\".7\"/></g>",
  shoe: "<ellipse cx=\"50\" cy=\"92\" rx=\"40\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M19 42q-5-7 0-10q5-2 7 5z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M14 78L17 44q1-5 6-5h14q3 10 12 10q8 0 11 8l9 5q19 2 20 16v3H14z\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M17 44q1-6 6-6h14q2 7 9 9l-2 6q-10 0-16-6H17z\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M23 68q16-2 30-11l5 6q-14 11-36 12z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><path d=\"M23 73q18-1 33-9\" fill=\"none\" stroke=\"#FF8CC2\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"31\" cy=\"58\" r=\"5\" fill=\"#FFFFFF\" opacity=\".65\"/><path d=\"M69 62q18 2 20 16H68q0-9 1-16z\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M74 66q7 1 10 7\" fill=\"none\" stroke=\"#DCE6F5\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M41 42q4-8 12-4l5 12-13 4z\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M47 50l8-3M50 56l9-3M54 62l9-3\" stroke=\"#514168\" stroke-width=\"5.2\" stroke-linecap=\"round\"/><path d=\"M47 50l8-3M50 56l9-3M54 62l9-3\" stroke=\"#FFFFFF\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M47 45q-6-6-2-9q5-2 6 6M49 45q6-6 9-2q2 4-5 5\" fill=\"none\" stroke=\"#514168\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><path d=\"M47 45q-6-6-2-9q5-2 6 6M49 45q6-6 9-2q2 4-5 5\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.9\" stroke-linecap=\"round\"/><path d=\"M11 78h79q3 0 3 5v2q0 4-4 4H14q-4 0-4-4v-3q0-4 1-4z\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M13 83.5h76\" stroke=\"#FF8CC2\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M18 89h8M31 89h8M44 89h8M57 89h8M70 89h8\" stroke=\"#514168\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>",
  hat: "<ellipse cx=\"50\" cy=\"92\" rx=\"40\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><ellipse cx=\"50\" cy=\"78\" rx=\"44\" ry=\"11\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M23 76c0-33 11-45 27-45s27 12 27 45z\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M33 44q7-8 16-8\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.4\" stroke-linecap=\"round\" opacity=\".85\"/><path d=\"M24 66q26 9 52 0v9q-26 9-52 0z\" fill=\"#FF8CC2\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"72\" cy=\"67\" r=\"5\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"1.8\"/><path d=\"M68 72l4 5l4-5\" fill=\"#FF8CC2\" stroke=\"#514168\" stroke-width=\"1.6\"/>",
  towel: "<ellipse cx=\"50\" cy=\"93\" rx=\"34\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"17\" y=\"32\" width=\"66\" height=\"58\" rx=\"7\" fill=\"#9CE8C4\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M17 32q33-15 66 0v14q-33 8-66 0z\" fill=\"#DDF8EB\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M17 70h66M17 80h66\" stroke=\"#FFFFFF\" stroke-width=\"4.2\"/><path d=\"M24 44v34\" stroke=\"#FFFFFF\" stroke-width=\"3.2\" stroke-linecap=\"round\" opacity=\".55\"/><path d=\"M24 90v4M32 90v4M40 90v4M48 90v4M56 90v4M64 90v4M72 90v4\" stroke=\"#514168\" stroke-width=\"2\" stroke-linecap=\"round\"/>",
  duck: "<ellipse cx=\"50\" cy=\"93\" rx=\"32\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M14 66q0-14 19-14h13q2-10 8-15q-11-11 1-22q14-9 23 5q6 9-2 17q14 3 14 21q0 27-40 27q-36 0-36-19z\" fill=\"#FFE570\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M78 27l15 4l-15 6z\" fill=\"#FF9F5A\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"69\" cy=\"24\" r=\"3.4\" fill=\"#514168\"/><circle cx=\"70\" cy=\"23\" r=\"1.2\" fill=\"#FFFFFF\"/><ellipse cx=\"64\" cy=\"31\" rx=\"3.4\" ry=\"2\" fill=\"#FF8CC2\" opacity=\".7\"/><path d=\"M32 63q16 14 32 0q-8-6-16-4q-8-2-16 4z\" fill=\"#FFF3B0\" stroke=\"#F2B640\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/>",
  cards: "<ellipse cx=\"50\" cy=\"94\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><g transform=\"rotate(-11 38 56)\"><rect x=\"16\" y=\"20\" width=\"46\" height=\"66\" rx=\"7\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"21\" y=\"25\" width=\"36\" height=\"56\" rx=\"4\" fill=\"#F0F7FF\" stroke=\"#A9D9FA\" stroke-width=\"1.8\"/><path d=\"M39 43l7 10l-7 10l-7-10z\" fill=\"#6EC1F6\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g><g transform=\"rotate(9 62 56)\"><rect x=\"39\" y=\"22\" width=\"46\" height=\"66\" rx=\"7\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"44\" y=\"27\" width=\"36\" height=\"56\" rx=\"4\" fill=\"#FFF3F8\" stroke=\"#FFB3D6\" stroke-width=\"1.8\"/><path d=\"M62 49c-4-5-12-1-7 6l7 8l7-8c5-7-3-11-7-6z\" fill=\"#FF7EB8\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g>",
  dice: "<ellipse cx=\"50\" cy=\"94\" rx=\"30\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M26 24h48q9 0 11 9l-5 12H18l-2-11q0-10 10-10z\" fill=\"#EFE8FA\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"17\" y=\"34\" width=\"60\" height=\"56\" rx=\"13\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"32\" cy=\"49\" r=\"5.5\" fill=\"#FF6B9A\"/><circle cx=\"47\" cy=\"62\" r=\"5.5\" fill=\"#FF6B9A\"/><circle cx=\"62\" cy=\"75\" r=\"5.5\" fill=\"#FF6B9A\"/><circle cx=\"43\" cy=\"29\" r=\"2.6\" fill=\"#6EC1F6\"/><circle cx=\"59\" cy=\"29\" r=\"2.6\" fill=\"#6EC1F6\"/><path d=\"M24 41q11-3 22-3\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-linecap=\"round\"/>",
  yarn: "<ellipse cx=\"50\" cy=\"94\" rx=\"30\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><circle cx=\"48\" cy=\"56\" r=\"33\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M20 42q28 4 50 36M24 70q20-30 52-28M38 24q10 30 0 64M60 26q-12 24 14 50\" fill=\"none\" stroke=\"#E0659E\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M78 68q14 10 8 24\" fill=\"none\" stroke=\"#FF7EB8\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M78 68q14 10 8 24\" fill=\"none\" stroke=\"#514168\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"M30 34q9-8 18-8\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.2\" stroke-linecap=\"round\" opacity=\".7\"/>",
  apple: "<ellipse cx=\"50\" cy=\"94\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M50 31c-10-8-35-5-35 24c0 24 16 38 26 38c4 0 6-2 9-2s5 2 9 2c10 0 26-14 26-38c0-29-25-32-35-24z\" fill=\"#FF7B8E\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 31q0-14 6-20\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M53 21q13-12 23-3q-11 12-23 3z\" fill=\"#7DE0B8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M56 20q7-3 13-1\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><path d=\"M27 50q2-9 9-12\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" opacity=\".88\"/><circle cx=\"29\" cy=\"60\" r=\"2.2\" fill=\"#FFFFFF\" opacity=\".8\"/>",
  banana: "<ellipse cx=\"50\" cy=\"94\" rx=\"34\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M20 35q6 42 44 44q22 0 28-20q-14 9-30 7q-26-3-34-33z\" fill=\"#F2C84B\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M12 47q6 44 46 44q26 0 34-22q-14 10-34 8q-28-3-38-32z\" fill=\"#FFE570\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M18 57q10 26 40 28\" fill=\"none\" stroke=\"#EAB833\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M24 65q10 14 26 16\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.6\" stroke-linecap=\"round\" opacity=\".8\"/><path d=\"M87 63l4-14l6 2l-3 14z\" fill=\"#9CBF5A\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"13\" cy=\"46\" rx=\"3\" ry=\"3.6\" fill=\"#7A5230\"/><ellipse cx=\"21\" cy=\"34\" rx=\"2.8\" ry=\"3.4\" fill=\"#7A5230\"/>",
  orange: "<ellipse cx=\"50\" cy=\"94\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><circle cx=\"50\" cy=\"57\" r=\"34\" fill=\"#FFB35C\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 23q2-8 9-11\" fill=\"none\" stroke=\"#514168\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M52 21q12-10 21-1q-10 10-21 1z\" fill=\"#7DE0B8\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"40\" cy=\"49\" r=\"1.8\" fill=\"#E6862E\"/><circle cx=\"60\" cy=\"63\" r=\"1.8\" fill=\"#E6862E\"/><circle cx=\"54\" cy=\"43\" r=\"1.8\" fill=\"#E6862E\"/><circle cx=\"44\" cy=\"70\" r=\"1.6\" fill=\"#E6862E\"/><path d=\"M28 48q2-10 11-14\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" opacity=\".85\"/>",
  dinosaur: "<ellipse cx=\"50\" cy=\"94\" rx=\"34\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M38 30l4-9l6 6l5-9l5 7l6-7l2 9\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M10 70q14-4 24-14q6-30 30-30q18 0 22 14q2 10-8 12H68q2 20-6 30v10H52v-8h-8v8H34V80q-14 0-24-10z\" fill=\"#8AE0B5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"52\" cy=\"69\" rx=\"9\" ry=\"12\" fill=\"#DDF8EB\"/><circle cx=\"73\" cy=\"36\" r=\"3.4\" fill=\"#514168\"/><circle cx=\"74\" cy=\"35\" r=\"1.2\" fill=\"#FFFFFF\"/><ellipse cx=\"69\" cy=\"43\" rx=\"3.8\" ry=\"2.2\" fill=\"#FF9FC9\" opacity=\".8\"/><path d=\"M73 45q6 3 10-1\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2\" stroke-linecap=\"round\"/><circle cx=\"44\" cy=\"48\" r=\"3\" fill=\"#59C498\"/><circle cx=\"34\" cy=\"62\" r=\"2.4\" fill=\"#59C498\"/>",
  bucket: "<ellipse cx=\"50\" cy=\"94\" rx=\"30\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M19 36q31-36 62 0\" fill=\"none\" stroke=\"#514168\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M19 36q31-36 62 0\" fill=\"none\" stroke=\"#FFE066\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M18 36h64l-8 55H26z\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M22 57h56l-2 12H24z\" fill=\"#FFE066\"/><ellipse cx=\"50\" cy=\"36\" rx=\"32\" ry=\"7\" fill=\"#DCF3FF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M27 46l4 36\" stroke=\"#FFFFFF\" stroke-width=\"3.6\" stroke-linecap=\"round\" opacity=\".65\"/>",
  mug: "<ellipse cx=\"50\" cy=\"94\" rx=\"30\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M68 38h9q15 0 15 17t-15 17h-9\" fill=\"none\" stroke=\"#514168\" stroke-width=\"10\" stroke-linecap=\"round\"/><path d=\"M68 38h9q15 0 15 17t-15 17h-9\" fill=\"none\" stroke=\"#7CC4F8\" stroke-width=\"4.8\" stroke-linecap=\"round\"/><path d=\"M18 28h50v48q0 16-16 16H34q-16 0-16-16z\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M19 52h48v10H19z\" fill=\"#FFFFFF\" opacity=\".82\"/><path d=\"M43 53c-2-3-7 0-4 4l4 4l4-4c3-4-2-7-4-4z\" fill=\"#FF7EB8\"/><ellipse cx=\"43\" cy=\"28\" rx=\"25\" ry=\"7\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"43\" cy=\"29\" rx=\"19\" ry=\"4\" fill=\"#9E6A43\"/><path d=\"M28 40v34\" stroke=\"#FFFFFF\" stroke-width=\"3.4\" stroke-linecap=\"round\" opacity=\".65\"/>",
  cup: '', // filled below: the same drawn cup the app already uses
  tshirt: "<ellipse cx=\"50\" cy=\"92\" rx=\"30\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M38 17q12-5 24 0q-12 8-24 0z\" fill=\"#59A6E6\" stroke=\"#514168\" stroke-width=\"2\"/><path d=\"M35 17L10 30L18 48L29 43V82C29 85 31 87 34 87H66C69 87 71 85 71 82V43L82 48L90 30L65 17C61 24 56 26 50 26C44 26 39 24 35 17Z\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><path d=\"M38 20.5C42 28.5 58 28.5 62 20.5\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.2\" stroke-linecap=\"round\" opacity=\".9\"/><path d=\"M50 38L54 46.2L63 47.5L56.5 53.8L58 62.8L50 58.6L42 62.8L43.5 53.8L37 47.5L46 46.2Z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M33 81H67\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2\" stroke-dasharray=\"4 3\" stroke-linecap=\"round\" opacity=\".65\"/><path d=\"M21 30l-5 4\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".65\"/>",
  glove: "<ellipse cx=\"50\" cy=\"94\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M28 84V54q0-24 22-24t22 24v30z\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M28 56L16 46q-6-5-1-11q5-4 10 1l7 8z\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"26\" y=\"76\" width=\"48\" height=\"14\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M34 78v10M44 78v10M56 78v10M66 78v10\" stroke=\"#DCC6F5\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M40 44q6-6 12-6\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.2\" stroke-linecap=\"round\" opacity=\".75\"/>",
  puzzle: "<ellipse cx=\"50\" cy=\"94\" rx=\"30\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M20 38h18q-5-14 9-16t10 16h18v18q14-5 16 9t-16 10v18H20V75q13 4 13-10t-13-9z\" fill=\"#8AE0B5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M27 45h12M27 52h8\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".8\"/><circle cx=\"52\" cy=\"64\" r=\"10\" fill=\"#DDF8EB\" opacity=\".6\"/>",
  doll: "<ellipse cx=\"50\" cy=\"95\" rx=\"28\" ry=\"3.8\" fill=\"#514168\" opacity=\".14\"/><path d=\"M35 30c-9-1-14 7-11 16c2 6-1 11 4 14c6 3 12-4 10-12c-1-5 1-10-3-18z\" fill=\"#B87344\" stroke=\"#514168\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M65 30c9-1 14 7 11 16c-2 6 1 11-4 14c-6 3-12-4-10-12c1-5-1-10 3-18z\" fill=\"#B87344\" stroke=\"#514168\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M27 42q4 2 8-1M28 50q4 2 7-1M73 42q-4 2-8-1M72 50q-4 2-7-1\" fill=\"none\" stroke=\"#8C5128\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><path d=\"M34 32l-7-4v8zM34 32l5-3v6z\" fill=\"#FF7EB8\" stroke=\"#514168\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><circle cx=\"34\" cy=\"32\" r=\"2.2\" fill=\"#FF5BA4\" stroke=\"#514168\" stroke-width=\"1.4\"/><path d=\"M66 32l7-4v8zM66 32l-5-3v6z\" fill=\"#FF7EB8\" stroke=\"#514168\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><circle cx=\"66\" cy=\"32\" r=\"2.2\" fill=\"#FF5BA4\" stroke=\"#514168\" stroke-width=\"1.4\"/><rect x=\"41\" y=\"75\" width=\"6.5\" height=\"14\" rx=\"3\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.2\"/><rect x=\"52.5\" y=\"75\" width=\"6.5\" height=\"14\" rx=\"3\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.2\"/><path d=\"M41.5 80h5.5M41.5 84h5.5M53 80h5.5M53 84h5.5\" stroke=\"#FF99C8\" stroke-width=\"2\"/><ellipse cx=\"43.5\" cy=\"90\" rx=\"5.5\" ry=\"3.8\" fill=\"#FF66AA\" stroke=\"#514168\" stroke-width=\"2.2\"/><ellipse cx=\"56.5\" cy=\"90\" rx=\"5.5\" ry=\"3.8\" fill=\"#FF66AA\" stroke=\"#514168\" stroke-width=\"2.2\"/><path d=\"M40.5 88.8q3 1.4 6 0M53.5 88.8q3 1.4 6 0\" stroke=\"#514168\" stroke-width=\"1.4\" fill=\"none\"/><path d=\"M38 51Q28 55 26 63\" fill=\"none\" stroke=\"#514168\" stroke-width=\"8.6\" stroke-linecap=\"round\"/><path d=\"M38 51Q28 55 26 63\" fill=\"none\" stroke=\"#FAD6BE\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M62 51Q72 55 74 63\" fill=\"none\" stroke=\"#514168\" stroke-width=\"8.6\" stroke-linecap=\"round\"/><path d=\"M62 51Q72 55 74 63\" fill=\"none\" stroke=\"#FAD6BE\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"37\" cy=\"50\" r=\"6\" fill=\"#FFD1E6\" stroke=\"#514168\" stroke-width=\"2.2\"/><circle cx=\"63\" cy=\"50\" r=\"6\" fill=\"#FFD1E6\" stroke=\"#514168\" stroke-width=\"2.2\"/><path d=\"M40 46h20l11 30q-5 4-10.5 0q-5 4-10.5 0q-5 4-10.5 0q-5 4-10.5 0z\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M31.5 72q4.5 3.5 9 0q5 3.5 9.5 0q5 3.5 9.5 0q4.5 3.5 9 0\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"43\" cy=\"60\" r=\"2.2\" fill=\"#FFFFFF\" opacity=\".8\"/><circle cx=\"57\" cy=\"62\" r=\"2.2\" fill=\"#FFFFFF\" opacity=\".8\"/><circle cx=\"49\" cy=\"68\" r=\"2.2\" fill=\"#FFFFFF\" opacity=\".8\"/><circle cx=\"61\" cy=\"55\" r=\"1.8\" fill=\"#FFFFFF\" opacity=\".75\"/><path d=\"M42 46q4 6 8 2q4 4 8-2\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\"/><circle cx=\"50\" cy=\"53\" r=\"2.2\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"1.3\"/><rect x=\"46.5\" y=\"42\" width=\"7\" height=\"5\" rx=\"2\" fill=\"#FAD6BE\" stroke=\"#514168\" stroke-width=\"2\"/><ellipse cx=\"50\" cy=\"30.5\" rx=\"14.5\" ry=\"13.5\" fill=\"#FAD6BE\" stroke=\"#514168\" stroke-width=\"2.5\"/><path d=\"M35.5 29c0-11 7-17 14.5-17s14.5 6 14.5 17c-3-4-7-6-10-4c-2-3-7-3-9 0c-3-2-7 0-10 4z\" fill=\"#B87344\" stroke=\"#514168\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M41 18q9-4 17 0\" fill=\"none\" stroke=\"#D99B6C\" stroke-width=\"2.2\" stroke-linecap=\"round\" opacity=\".85\"/><circle cx=\"43.8\" cy=\"31.5\" r=\"2.7\" fill=\"#514168\"/><circle cx=\"56.2\" cy=\"31.5\" r=\"2.7\" fill=\"#514168\"/><circle cx=\"43\" cy=\"30.6\" r=\"1\" fill=\"#FFFFFF\"/><circle cx=\"55.4\" cy=\"30.6\" r=\"1\" fill=\"#FFFFFF\"/><ellipse cx=\"39.5\" cy=\"35.2\" rx=\"2.8\" ry=\"1.6\" fill=\"#FF8CB8\" opacity=\".65\"/><ellipse cx=\"60.5\" cy=\"35.2\" rx=\"2.8\" ry=\"1.6\" fill=\"#FF8CB8\" opacity=\".65\"/><path d=\"M47 36.8q3 3.2 6 0\" fill=\"none\" stroke=\"#D9537C\" stroke-width=\"2\" stroke-linecap=\"round\"/>",
  robot: "<ellipse cx=\"50\" cy=\"94\" rx=\"30\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M50 15V7\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"6\" r=\"4.5\" fill=\"#FF7B8E\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M24 58H14M76 58h10\" stroke=\"#514168\" stroke-width=\"6.5\" stroke-linecap=\"round\"/><path d=\"M24 58H14M76 58h10\" stroke=\"#C7D2E0\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"13\" cy=\"58\" r=\"4.5\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"87\" cy=\"58\" r=\"4.5\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"35\" y=\"81\" width=\"11\" height=\"11\" rx=\"3\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"54\" y=\"81\" width=\"11\" height=\"11\" rx=\"3\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"26\" y=\"45\" width=\"48\" height=\"39\" rx=\"9\" fill=\"#C7D2E0\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"36\" y=\"53\" width=\"28\" height=\"16\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"43\" cy=\"61\" r=\"3\" fill=\"#FF7B8E\"/><circle cx=\"50\" cy=\"61\" r=\"3\" fill=\"#FFE066\"/><circle cx=\"57\" cy=\"61\" r=\"3\" fill=\"#7DE0B8\"/><rect x=\"28\" y=\"15\" width=\"44\" height=\"28\" rx=\"9\" fill=\"#CEB2F5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"41\" cy=\"28\" r=\"5\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"59\" cy=\"28\" r=\"5\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"41\" cy=\"28\" r=\"2.2\" fill=\"#514168\"/><circle cx=\"59\" cy=\"28\" r=\"2.2\" fill=\"#514168\"/><path d=\"M43 37h14\" stroke=\"#514168\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>",
  train: "<ellipse cx=\"50\" cy=\"94\" rx=\"40\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><circle cx=\"28\" cy=\"20\" r=\"6\" fill=\"#FFFFFF\" stroke=\"#DCC6F5\" stroke-width=\"2\"/><circle cx=\"40\" cy=\"14\" r=\"4.5\" fill=\"#FFFFFF\" stroke=\"#DCC6F5\" stroke-width=\"2\"/><rect x=\"58\" y=\"34\" width=\"13\" height=\"20\" rx=\"3\" fill=\"#6F6A86\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"54\" y=\"30\" width=\"21\" height=\"7\" rx=\"3\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M12 80V39h32v41zM44 80V53h42v27z\" fill=\"#FF8DA1\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"17\" y=\"45\" width=\"22\" height=\"17\" rx=\"4\" fill=\"#DCF3FF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"8\" y=\"35\" width=\"40\" height=\"7\" rx=\"3\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M44 68h42\" stroke=\"#FFE066\" stroke-width=\"4.5\"/><circle cx=\"24\" cy=\"83\" r=\"8.5\" fill=\"#514168\"/><circle cx=\"56\" cy=\"83\" r=\"8.5\" fill=\"#514168\"/><circle cx=\"77\" cy=\"83\" r=\"8.5\" fill=\"#514168\"/><circle cx=\"24\" cy=\"83\" r=\"3.5\" fill=\"#FFE066\"/><circle cx=\"56\" cy=\"83\" r=\"3.5\" fill=\"#FFE066\"/><circle cx=\"77\" cy=\"83\" r=\"3.5\" fill=\"#FFE066\"/>",
  umbrella: "<ellipse cx=\"50\" cy=\"94\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M50 42v42q0 8-8 8t-8-8\" fill=\"none\" stroke=\"#514168\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M50 12V7\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M9 46c4-32 78-32 82 0c-7-6-14 0-21 0c-7-6-13 0-20 0c-7-6-13 0-20 0c-7-6-14 0-21 0z\" fill=\"#CEB2F5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 14c-11 8-14 20-14 32h28c0-12-3-24-14-32z\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M22 36q6-12 16-16\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".75\"/>",
  backpack: "<ellipse cx=\"50\" cy=\"94\" rx=\"30\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M39 18q0-10 11-10t11 10\" fill=\"none\" stroke=\"#514168\" stroke-width=\"4.8\" stroke-linecap=\"round\"/><rect x=\"16\" y=\"54\" width=\"10\" height=\"24\" rx=\"4\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"74\" y=\"54\" width=\"10\" height=\"24\" rx=\"4\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M23 44q0-26 27-26t27 26v39q0 9-9 9H32q-9 0-9-9z\" fill=\"#FFB35C\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M26 42q24 10 48 0\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.2\"/><rect x=\"33\" y=\"58\" width=\"34\" height=\"24\" rx=\"6\" fill=\"#FFD39B\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M35 64h30\" stroke=\"#514168\" stroke-width=\"2.2\" stroke-dasharray=\"3 2\"/><circle cx=\"50\" cy=\"36\" r=\"6\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 32l1.2 2.5l2.8.4l-2 2l.5 2.7l-2.5-1.3l-2.5 1.3l.5-2.7l-2-2l2.8-.4z\" fill=\"#FF7EB8\"/>",
  basket: "<ellipse cx=\"50\" cy=\"94\" rx=\"34\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M20 50q0-34 30-34t30 34\" fill=\"none\" stroke=\"#514168\" stroke-width=\"8\" stroke-linecap=\"round\"/><path d=\"M20 50q0-34 30-34t30 34\" fill=\"none\" stroke=\"#E8B87A\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><path d=\"M12 50h76l-8 42H20z\" fill=\"#E8B87A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"10\" y=\"46\" width=\"80\" height=\"8\" rx=\"4\" fill=\"#F4CFA0\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M16 64h68M18 77h64M33 54l-2 38M50 54v38M67 54l2 38\" stroke=\"#B87A3A\" stroke-width=\"2.2\"/>",
  sponge: "<ellipse cx=\"50\" cy=\"88\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"18\" y=\"44\" width=\"64\" height=\"34\" rx=\"10\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"18\" y=\"64\" width=\"64\" height=\"14\" rx=\"6\" fill=\"#A7E8C6\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"32\" cy=\"53\" r=\"3\" fill=\"#E8C253\" stroke=\"#514168\" stroke-width=\"1.4\"/><circle cx=\"50\" cy=\"56\" r=\"2.5\" fill=\"#E8C253\" stroke=\"#514168\" stroke-width=\"1.4\"/><circle cx=\"68\" cy=\"52\" r=\"3.2\" fill=\"#E8C253\" stroke=\"#514168\" stroke-width=\"1.4\"/><circle cx=\"40\" cy=\"59\" r=\"2\" fill=\"#E8C253\"/><circle cx=\"59\" cy=\"50\" r=\"1.8\" fill=\"#E8C253\"/><circle cx=\"28\" cy=\"32\" r=\"4.5\" fill=\"#FFFFFF\" stroke=\"#A9D9FA\" stroke-width=\"1.8\"/><circle cx=\"42\" cy=\"24\" r=\"3.5\" fill=\"#FFFFFF\" stroke=\"#A9D9FA\" stroke-width=\"1.8\"/><circle cx=\"70\" cy=\"30\" r=\"5\" fill=\"#FFFFFF\" stroke=\"#A9D9FA\" stroke-width=\"1.8\"/>",
  toothbrush: "<ellipse cx=\"50\" cy=\"86\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><g transform=\"rotate(-20 50 54)\"><rect x=\"14\" y=\"50\" width=\"72\" height=\"11\" rx=\"5.5\" fill=\"#A7E8C6\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M26 52h18\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".7\"/><rect x=\"64\" y=\"37\" width=\"18\" height=\"13\" rx=\"3\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M68 38v11M73 38v11M78 38v11\" stroke=\"#A9D9FA\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M66 36c2-5 10-6 15-2 2 2 0 4-3 4h-10c-2 0-3-1-2-2z\" fill=\"#F8B9D5\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g>",
  comb: "<ellipse cx=\"50\" cy=\"86\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"14\" y=\"38\" width=\"72\" height=\"14\" rx=\"7\" fill=\"#DCC6F5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M20 52v18M27 52v18M34 52v18M41 52v18M48 52v18M55 52v18M62 52v18M69 52v18M76 52v18\" stroke=\"#514168\" stroke-width=\"4.2\" stroke-linecap=\"round\"/><path d=\"M20 52v18M27 52v18M34 52v18M41 52v18M48 52v18M55 52v18M62 52v18M69 52v18M76 52v18\" stroke=\"#DCC6F5\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M24 43h38\" stroke=\"#FFFFFF\" stroke-width=\"2.6\" stroke-linecap=\"round\" opacity=\".75\"/>",
  hairbrush: "<ellipse cx=\"50\" cy=\"94\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"44\" y=\"54\" width=\"12\" height=\"34\" rx=\"6\" fill=\"#F8B9D5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"36\" rx=\"20\" ry=\"24\" fill=\"#F8B9D5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"36\" rx=\"14\" ry=\"18\" fill=\"#FFF7E2\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"44\" cy=\"26\" r=\"1.8\" fill=\"#514168\"/><circle cx=\"50\" cy=\"24\" r=\"1.8\" fill=\"#514168\"/><circle cx=\"56\" cy=\"26\" r=\"1.8\" fill=\"#514168\"/><circle cx=\"42\" cy=\"34\" r=\"1.8\" fill=\"#514168\"/><circle cx=\"50\" cy=\"34\" r=\"1.8\" fill=\"#514168\"/><circle cx=\"58\" cy=\"34\" r=\"1.8\" fill=\"#514168\"/><circle cx=\"44\" cy=\"43\" r=\"1.8\" fill=\"#514168\"/><circle cx=\"50\" cy=\"45\" r=\"1.8\" fill=\"#514168\"/><circle cx=\"56\" cy=\"43\" r=\"1.8\" fill=\"#514168\"/><circle cx=\"50\" cy=\"80\" r=\"2.2\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"1.4\"/>",
  tissuebox: "<ellipse cx=\"50\" cy=\"90\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M36 48c-8-16 0-30 14-26 10 2 14-4 18 6-2 10-8 16-14 20z\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M44 30c4-2 9-2 12 2\" fill=\"none\" stroke=\"#A9D9FA\" stroke-width=\"2\" stroke-linecap=\"round\"/><rect x=\"18\" y=\"46\" width=\"64\" height=\"36\" rx=\"8\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"48\" rx=\"16\" ry=\"4\" fill=\"#514168\" opacity=\".35\"/><path d=\"M28 60l6-4 6 4-6 4zM46 66l6-4 6 4-6 4zM64 60l6-4 6 4-6 4z\" fill=\"#FFE58F\" opacity=\".9\"/><rect x=\"18\" y=\"46\" width=\"64\" height=\"36\" rx=\"8\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  toiletroll: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M24 30v54q0 8 23 8t23-8V30z\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M70 50l14 4q4 2 4 8v22q0 6-6 6H64q-6 0-6-5V60z\" fill=\"#F6F2FC\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M62 68h22\" stroke=\"#C7C1DA\" stroke-width=\"2.6\" stroke-dasharray=\"4 4\" stroke-linecap=\"round\"/><ellipse cx=\"47\" cy=\"30\" rx=\"23\" ry=\"8.5\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"47\" cy=\"30\" rx=\"9.5\" ry=\"3.8\" fill=\"#D9A066\" stroke=\"#514168\" stroke-width=\"2.8\"/><path d=\"M32 46v32\" stroke=\"#E8E3F2\" stroke-width=\"4\" stroke-linecap=\"round\"/>",
  paperplate: "<ellipse cx=\"50\" cy=\"82\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><ellipse cx=\"50\" cy=\"56\" rx=\"36\" ry=\"20\" fill=\"#FFFDF7\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"56\" rx=\"26\" ry=\"13\" fill=\"none\" stroke=\"#E3DEEE\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><ellipse cx=\"50\" cy=\"56\" rx=\"18\" ry=\"8.5\" fill=\"#FFF7E2\" stroke=\"#D5CBE8\" stroke-width=\"1.6\"/><path d=\"M28 46a28 13 0 0 1 28-4\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-linecap=\"round\"/>",
  helicopter: "<ellipse cx=\"50\" cy=\"90\" rx=\"34\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M30 82h40M38 72v10M58 72v10\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M26 24h52\" stroke=\"#514168\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"24\" x2=\"50\" y2=\"36\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M16 50l20-4v10l-20 2z\" fill=\"#FF9F9F\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"15\" cy=\"52\" r=\"7\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M32 52c0-14 12-18 28-18s24 8 24 22-8 16-24 16H42c-6 0-10-8-10-20z\" fill=\"#FF9F9F\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M58 38c10 0 20 5 22 16H58z\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M40 46h10\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".7\"/>",
  eggcarton: "<ellipse cx=\"50\" cy=\"93\" rx=\"40\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M12 46q0-18 14-18h48q14 0 14 18v8H12z\" fill=\"#E8D5B5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"25\" cy=\"50\" rx=\"8.5\" ry=\"11.5\" fill=\"#FFF7E6\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"42\" cy=\"50\" rx=\"8.5\" ry=\"11.5\" fill=\"#FFF7E6\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"58\" cy=\"50\" rx=\"8.5\" ry=\"11.5\" fill=\"#FFF7E6\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"75\" cy=\"50\" rx=\"8.5\" ry=\"11.5\" fill=\"#FFF7E6\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M8 58h84l-6 30H14z\" fill=\"#F0DFC2\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M16 64q10 12 20 0q14 12 28 0q10 12 20 0\" fill=\"none\" stroke=\"#C9B28B\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>",
  jar: "<ellipse cx=\"50\" cy=\"94\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"26\" y=\"13\" width=\"48\" height=\"14\" rx=\"5\" fill=\"#FF8DA1\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M32 16h36\" stroke=\"#FFFFFF\" stroke-width=\"2.4\" stroke-linecap=\"round\" opacity=\".7\"/><path d=\"M25 27h50q7 0 7 9v48q0 8-8 8H26q-8 0-8-8V36q0-9 7-9z\" fill=\"#DCF3FF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M20 50h60v34q0 6-6 6H26q-6 0-6-6z\" fill=\"#FFDF9E\" opacity=\".65\"/><rect x=\"29\" y=\"51\" width=\"42\" height=\"22\" rx=\"5\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M37 59h26M37 66h18\" stroke=\"#CEB2F5\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><path d=\"M28 36v42\" stroke=\"#FFFFFF\" stroke-width=\"3.6\" stroke-linecap=\"round\" opacity=\".75\"/>",
  lid: "<ellipse cx=\"50\" cy=\"92\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M10 69q0-23 40-23t40 23v8q0 11-40 11T10 77z\" fill=\"#FF8DA1\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"69\" rx=\"40\" ry=\"12\" fill=\"#FFB3C1\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"37\" y=\"51\" width=\"26\" height=\"13\" rx=\"6.5\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M22 68q8-6 18-7\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.4\" stroke-linecap=\"round\"/>",
  hoop: "<ellipse cx=\"50\" cy=\"94\" rx=\"34\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><ellipse cx=\"50\" cy=\"52\" rx=\"38\" ry=\"36\" fill=\"none\" stroke=\"#514168\" stroke-width=\"13\"/><ellipse cx=\"50\" cy=\"52\" rx=\"38\" ry=\"36\" fill=\"none\" stroke=\"#FF7EB8\" stroke-width=\"7.6\"/><ellipse cx=\"50\" cy=\"52\" rx=\"38\" ry=\"36\" fill=\"none\" stroke=\"#FFE066\" stroke-width=\"7.6\" stroke-dasharray=\"14 14\"/><ellipse cx=\"50\" cy=\"52\" rx=\"38\" ry=\"36\" fill=\"none\" stroke=\"#7CC4F8\" stroke-width=\"7.6\" stroke-dasharray=\"10 18\" stroke-dashoffset=\"7\"/>",
  frisbee: "<ellipse cx=\"50\" cy=\"91\" rx=\"40\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M7 67q0 17 43 17t43-17\" fill=\"#59C498\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"64\" rx=\"43\" ry=\"15\" fill=\"#8AE0B5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"62\" rx=\"28\" ry=\"9\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.6\" stroke-dasharray=\"6 4\"/><path d=\"M40 62l5-4l5 3l5-3l5 4\" fill=\"none\" stroke=\"#FFE066\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M18 60q8-7 20-8\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.2\" stroke-linecap=\"round\"/>",
  cereal: "<ellipse cx=\"50\" cy=\"94\" rx=\"30\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"22\" y=\"13\" width=\"56\" height=\"79\" rx=\"7\" fill=\"#FF8DA1\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"30\" y=\"21\" width=\"40\" height=\"14\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M36 28h28\" stroke=\"#FF7EB8\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"60\" r=\"19\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M33 60a17 17 0 0 0 34 0z\" fill=\"#FFE066\"/><circle cx=\"44\" cy=\"54\" r=\"3.2\" fill=\"#D9A066\"/><circle cx=\"54\" cy=\"52\" r=\"3\" fill=\"#FF8CC2\"/><circle cx=\"58\" cy=\"58\" r=\"3\" fill=\"#8AE0B5\"/>",
  milkcarton: "<ellipse cx=\"50\" cy=\"94\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M26 35l7-18h34l7 18v55q0 3-3 3H29q-3 0-3-3z\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M26 35h48l-7-18H33z\" fill=\"#DCF3FF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"40\" y=\"10\" width=\"20\" height=\"7\" rx=\"3\" fill=\"#5BA8F0\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M26 54h48v24H26z\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"66\" r=\"6\" fill=\"#FFFFFF\"/>",
  clock: "<ellipse cx=\"50\" cy=\"93\" rx=\"32\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><circle cx=\"50\" cy=\"52\" r=\"36\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"52\" r=\"29\" fill=\"#FAF6FF\" stroke=\"#CEB2F5\" stroke-width=\"3.6\"/><path d=\"M50 26v5M50 73v5M24 52h5M71 52h5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M50 52V33M50 52l13 8\" stroke=\"#514168\" stroke-width=\"3.4\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"52\" r=\"4\" fill=\"#FF7EB8\" stroke=\"#514168\" stroke-width=\"1.8\"/>",
  leaf: "<ellipse cx=\"50\" cy=\"94\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M18 84q-8-46 30-66q32-12 38-6q4 32-18 54q-20 22-50 18z\" fill=\"#8AE0B5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M14 90q34-34 64-66\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M40 62l-5-18M52 50l14 4M32 72l12 2M60 40l-4-12\" fill=\"none\" stroke=\"#4BA67E\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M26 54q6-18 22-26\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".65\"/>",
  stone: "<ellipse cx=\"50\" cy=\"92\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M12 80q-4-22 14-34q12-13 30-11q22 2 31 20q7 14 1 25q-2 7-11 7H20q-6 0-8-7z\" fill=\"#C7D2E0\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M24 54q10-12 24-11\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" opacity=\".75\"/><path d=\"M54 57q9 2 13 9M31 73q6 5 14 5\" fill=\"none\" stroke=\"#9AA8BD\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><circle cx=\"68\" cy=\"78\" r=\"2.6\" fill=\"#9AA8BD\"/>",
  flower: "<ellipse cx=\"50\" cy=\"94\" rx=\"24\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M50 50v42\" stroke=\"#59C498\" stroke-width=\"5.2\" stroke-linecap=\"round\"/><path d=\"M50 78q14-12 24-5q-9 12-24 5zM50 72q-14-12-24-5q9 12 24 5z\" fill=\"#8AE0B5\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"22\" r=\"11.5\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"68\" cy=\"34\" r=\"11.5\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"61\" cy=\"53\" r=\"11.5\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"39\" cy=\"53\" r=\"11.5\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"32\" cy=\"34\" r=\"11.5\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"39\" r=\"10.5\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"46\" cy=\"38\" r=\"1.6\" fill=\"#514168\"/><circle cx=\"54\" cy=\"38\" r=\"1.6\" fill=\"#514168\"/><path d=\"M47 42q3 2.8 6 0\" fill=\"none\" stroke=\"#514168\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>",
  shell: "<ellipse cx=\"50\" cy=\"94\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M41 91h18l-5-8h-8z\" fill=\"#FFD3B0\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 86L13 50q5-36 37-38q32 2 37 38z\" fill=\"#FFD3B0\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 86L31 21M50 86V12M50 86l19-65M50 86L19 44M50 86l31-42\" fill=\"none\" stroke=\"#E59862\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M22 46q6-18 22-24\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.4\" stroke-linecap=\"round\" opacity=\".7\"/>",
  crown: "<ellipse cx=\"50\" cy=\"92\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M13 84V34l21 20l16-34l16 34l21-20v50z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"13\" y=\"72\" width=\"74\" height=\"14\" rx=\"4\" fill=\"#F6C844\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"13\" cy=\"31\" r=\"4.5\" fill=\"#FFF3B0\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"17\" r=\"5\" fill=\"#FFF3B0\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"87\" cy=\"31\" r=\"4.5\" fill=\"#FFF3B0\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"60\" r=\"6\" fill=\"#FF7EB8\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"30\" cy=\"64\" r=\"4\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"70\" cy=\"64\" r=\"4\" fill=\"#8AE0B5\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  button: "<ellipse cx=\"50\" cy=\"93\" rx=\"30\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><circle cx=\"50\" cy=\"54\" r=\"34\" fill=\"#CEB2F5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"54\" r=\"24\" fill=\"#DFCAFA\" stroke=\"#A682DE\" stroke-width=\"2.4\"/><circle cx=\"42\" cy=\"46\" r=\"4.2\" fill=\"#514168\"/><circle cx=\"58\" cy=\"46\" r=\"4.2\" fill=\"#514168\"/><circle cx=\"42\" cy=\"62\" r=\"4.2\" fill=\"#514168\"/><circle cx=\"58\" cy=\"62\" r=\"4.2\" fill=\"#514168\"/><path d=\"M42 46l16 16M58 46L42 62\" stroke=\"#FFE066\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M26 38q8-12 20-12\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.2\" stroke-linecap=\"round\" opacity=\".7\"/>",
  marker: "<ellipse cx=\"50\" cy=\"94\" rx=\"20\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><g transform=\"rotate(24 50 52)\"><path d=\"M44 16l6-10l6 10z\" fill=\"#5BA8F0\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"38\" y=\"16\" width=\"24\" height=\"22\" rx=\"4\" fill=\"#5BA8F0\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"37\" y=\"38\" width=\"26\" height=\"52\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"37\" y=\"52\" width=\"26\" height=\"18\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2\"/><path d=\"M44 45v36\" stroke=\"#E8F4FE\" stroke-width=\"3\" stroke-linecap=\"round\"/></g>",
  bow: "<ellipse cx=\"50\" cy=\"92\" rx=\"32\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M46 52l-14 38l10-6l4 7l6-37zM54 52l14 38l-10-6l-4 7l-6-37z\" fill=\"#FF7EB8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M48 48L14 26q-5 16 2 34l32-12zM52 48l34-22q5 16-2 34L52 48z\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"48\" r=\"9.5\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M22 36q8 4 14 2M78 36q-8 4-14 2\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.6\" stroke-linecap=\"round\" opacity=\".8\"/>",
  tape: "<ellipse cx=\"50\" cy=\"93\" rx=\"34\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M58 64h28l-5 15H55z\" fill=\"#FFF7E2\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M84 64l3 4l-3 5l1 6\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\"/><circle cx=\"44\" cy=\"56\" r=\"32\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"44\" cy=\"56\" r=\"15\" fill=\"#D9A066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"44\" cy=\"56\" r=\"9.5\" fill=\"#FAF8F5\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M24 38q10-12 24-11\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.4\" stroke-linecap=\"round\" opacity=\".88\"/>",
  glue: "<ellipse cx=\"50\" cy=\"94\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M44 10h12l4 18H40z\" fill=\"#FF9F5A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"35\" y=\"28\" width=\"30\" height=\"10\" rx=\"4\" fill=\"#FF9F5A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M27 38h46q6 0 6 9v37q0 8-8 8H29q-8 0-8-8V47q0-9 6-9z\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"27\" y=\"53\" width=\"46\" height=\"25\" rx=\"4\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M35 61h30M35 69h18\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"67\" cy=\"46\" r=\"2.2\" fill=\"#E2DBE9\"/><path d=\"M28 45v32\" stroke=\"#F0F5FC\" stroke-width=\"3.4\" stroke-linecap=\"round\"/>",
  gluestick: "<ellipse cx=\"50\" cy=\"94\" rx=\"24\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"34\" y=\"10\" width=\"32\" height=\"18\" rx=\"6\" fill=\"#FF8CC2\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"31\" y=\"28\" width=\"38\" height=\"50\" rx=\"5\" fill=\"#CEB2F5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"33\" y=\"78\" width=\"34\" height=\"14\" rx=\"5\" fill=\"#FF8CC2\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M39 81v8M47 81v8M55 81v8M62 81v8\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" stroke-linecap=\"round\" opacity=\".6\"/><rect x=\"35\" y=\"42\" width=\"30\" height=\"22\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M40 50h20M43 57h14\" stroke=\"#FFE066\" stroke-width=\"3.6\" stroke-linecap=\"round\"/>",
  straw: "<ellipse cx=\"50\" cy=\"94\" rx=\"20\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M36 90L52 24l24-8\" fill=\"none\" stroke=\"#514168\" stroke-width=\"11\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M36 90L52 24l24-8\" fill=\"none\" stroke=\"#A9D9FA\" stroke-width=\"6.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M40 74l5-18M46 50l5-18\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\".9\"/><path d=\"M51 28l6-2M55 21l4 2\" fill=\"none\" stroke=\"#514168\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><circle cx=\"76\" cy=\"16\" r=\"2.2\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"1.5\"/><ellipse cx=\"36\" cy=\"90\" rx=\"4.5\" ry=\"2.2\" fill=\"#7FB7EE\" stroke=\"#514168\" stroke-width=\"1.6\"/><path d=\"M64 36l2 5 5 1-4 3 1 5-4-2-4 2 1-5-4-3 5-1z\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"1.4\" opacity=\".9\"/>",
  rubberband: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><ellipse cx=\"50\" cy=\"60\" rx=\"34\" ry=\"20\" fill=\"none\" stroke=\"#514168\" stroke-width=\"14\"/><ellipse cx=\"50\" cy=\"60\" rx=\"34\" ry=\"20\" fill=\"none\" stroke=\"#FF9F9F\" stroke-width=\"7\"/><ellipse cx=\"50\" cy=\"48\" rx=\"28\" ry=\"15\" fill=\"none\" stroke=\"#514168\" stroke-width=\"12\" transform=\"rotate(-12 50 48)\"/><ellipse cx=\"50\" cy=\"48\" rx=\"28\" ry=\"15\" fill=\"none\" stroke=\"#FFE58F\" stroke-width=\"6\" transform=\"rotate(-12 50 48)\"/>",
  popsicle: "<ellipse cx=\"50\" cy=\"94\" rx=\"20\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"44\" y=\"64\" width=\"12\" height=\"24\" rx=\"6\" fill=\"#F2D2A9\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M30 34a20 20 0 0 1 40 0v28a6 6 0 0 1-6 6H36a6 6 0 0 1-6-6z\" fill=\"#FF9F9F\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M30 40h40v12H30z\" fill=\"#FFE58F\" opacity=\".9\"/><path d=\"M30 52h40v10a6 6 0 0 1-6 6H36a6 6 0 0 1-6-6z\" fill=\"#A9D9FA\" opacity=\".9\"/><path d=\"M30 34a20 20 0 0 1 40 0v28a6 6 0 0 1-6 6H36a6 6 0 0 1-6-6z\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M39 28v28M61 28v28\" stroke=\"#FFFFFF\" stroke-width=\"3.2\" stroke-linecap=\"round\" opacity=\".55\"/>",
  pipecleaner: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M16 78c6-18 18-18 22 0s16 18 22 0s18-18 24-4\" fill=\"none\" stroke=\"#514168\" stroke-width=\"13\" stroke-linecap=\"round\"/><path d=\"M16 78c6-18 18-18 22 0s16 18 22 0s18-18 24-4\" fill=\"none\" stroke=\"#FF8CB8\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M18 46c8-20 20 8 28-14s18 6 34-12\" fill=\"none\" stroke=\"#514168\" stroke-width=\"13\" stroke-linecap=\"round\"/><path d=\"M18 46c8-20 20 8 28-14s18 6 34-12\" fill=\"none\" stroke=\"#A7E8C6\" stroke-width=\"7\" stroke-linecap=\"round\"/>",
  foil: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M12 62l16-32h56l-10 34z\" fill=\"#D8E0F0\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"12\" y=\"60\" width=\"64\" height=\"28\" rx=\"6\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M36 40l14-4M48 50l16-5\" stroke=\"#FFFFFF\" stroke-width=\"4.5\" stroke-linecap=\"round\"/><path d=\"M78 22l2 5 5 2-5 2-2 5-2-5-5-2 5-2z\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\"/>",
  string: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><ellipse cx=\"50\" cy=\"30\" rx=\"26\" ry=\"9\" fill=\"#D9A066\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"28\" y=\"30\" width=\"44\" height=\"54\" rx=\"4\" fill=\"#FFF3D6\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M28 42h44M28 52h44M28 62h44M28 72h44\" stroke=\"#E8B87A\" stroke-width=\"3.6\"/><ellipse cx=\"50\" cy=\"84\" rx=\"26\" ry=\"9\" fill=\"#D9A066\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M72 68q16 6 12 22\" fill=\"none\" stroke=\"#514168\" stroke-width=\"3.4\" stroke-linecap=\"round\"/>",
  cardboard: "<ellipse cx=\"50\" cy=\"90\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M18 38l32-12 32 12v36L50 86 18 74z\" fill=\"#D9A066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M18 38l32 12v36L18 74z\" fill=\"#C48A52\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M82 38L50 50v36l32-12z\" fill=\"#E5B27D\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M18 38l16-14 16 14 16-14 16 14-32 12z\" fill=\"#F2D2A9\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M44 33l12 10\" stroke=\"#FFE58F\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\".8\"/>",
  papertowel: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M28 16v68q0 9 20 9t20-9V16z\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M68 42l16 4q4 2 4 8v28q0 6-6 6H62q-6 0-6-5V54z\" fill=\"#F6F2FC\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M60 66h24\" stroke=\"#C7C1DA\" stroke-width=\"2.6\" stroke-dasharray=\"4 4\" stroke-linecap=\"round\"/><ellipse cx=\"48\" cy=\"16\" rx=\"20\" ry=\"7.5\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"48\" cy=\"16\" rx=\"8\" ry=\"3.2\" fill=\"#D9A066\" stroke=\"#514168\" stroke-width=\"2.6\"/><path d=\"M36 30v48\" stroke=\"#ECE7F5\" stroke-width=\"4\" stroke-linecap=\"round\"/>",
  bottlecap: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><ellipse cx=\"50\" cy=\"64\" rx=\"34\" ry=\"18\" fill=\"#7FB7EE\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M16 50v14q0 18 34 18t34-18V50z\" fill=\"#7FB7EE\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M28 60v16M39 64v17M50 66v16M61 64v17M72 60v16\" stroke=\"#514168\" stroke-width=\"2.8\" stroke-linecap=\"round\" opacity=\".35\"/><ellipse cx=\"50\" cy=\"50\" rx=\"34\" ry=\"16\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M26 44q10-8 24-8\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4.5\" stroke-linecap=\"round\" opacity=\".85\"/>",
  pompom: "<ellipse cx=\"50\" cy=\"92\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><circle cx=\"34\" cy=\"63\" r=\"21\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"68\" cy=\"63\" r=\"19\" fill=\"#8AE0B5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"40\" r=\"22\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M40 31l4-4M58 29l4 4M48 48h4M25 58h4M72 56l4 4\" stroke=\"#FFFFFF\" stroke-width=\"3.4\" stroke-linecap=\"round\" opacity=\".88\"/>",
  cottonball: "<ellipse cx=\"50\" cy=\"90\" rx=\"34\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M22 83q-13-2-13-16q0-14 14-15q6-21 27-21q21 0 27 19q13 2 13 16q0 17-15 17z\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M26 61q7-12 20-12M56 54q9 0 13 9\" fill=\"none\" stroke=\"#E2D6F5\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"38\" cy=\"70\" r=\"2\" fill=\"#E2D6F5\"/><circle cx=\"62\" cy=\"72\" r=\"2\" fill=\"#E2D6F5\"/>",
  notebook: "<ellipse cx=\"50\" cy=\"94\" rx=\"30\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"20\" y=\"12\" width=\"64\" height=\"80\" rx=\"9\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"28\" y=\"23\" width=\"48\" height=\"23\" rx=\"5\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M35 31h34M35 38h22\" stroke=\"#CEB2F5\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><path d=\"M50 58l3.2 6.5l7.2 1l-5.2 5l1.2 7l-6.4-3.4l-6.4 3.4l1.2-7l-5.2-5l7.2-1z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"12\" y=\"21\" width=\"15\" height=\"6\" rx=\"3\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"12\" y=\"35\" width=\"15\" height=\"6\" rx=\"3\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"12\" y=\"49\" width=\"15\" height=\"6\" rx=\"3\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"12\" y=\"63\" width=\"15\" height=\"6\" rx=\"3\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"12\" y=\"77\" width=\"15\" height=\"6\" rx=\"3\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  pencil: "<ellipse cx=\"50\" cy=\"94\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><g transform=\"rotate(-42 50 52)\"><rect x=\"74\" y=\"42\" width=\"14\" height=\"20\" rx=\"6\" fill=\"#FF8CC2\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"24\" y=\"42\" width=\"44\" height=\"20\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"25\" y=\"44\" width=\"42\" height=\"5\" fill=\"#FFF3B0\"/><rect x=\"25\" y=\"55\" width=\"42\" height=\"5\" fill=\"#F2C84B\"/><rect x=\"66\" y=\"41\" width=\"11\" height=\"22\" rx=\"2\" fill=\"#DCE5F0\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><line x1=\"70\" y1=\"42\" x2=\"70\" y2=\"62\" stroke=\"#514168\" stroke-width=\"1.6\"/><line x1=\"73\" y1=\"42\" x2=\"73\" y2=\"62\" stroke=\"#514168\" stroke-width=\"1.6\"/><path d=\"M24 42L8 52l16 10z\" fill=\"#F2D2A9\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M13 49L8 52l5 3z\" fill=\"#514168\"/></g>",
  ruler: "<ellipse cx=\"50\" cy=\"92\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><g transform=\"rotate(-18 50 54)\"><rect x=\"10\" y=\"38\" width=\"80\" height=\"30\" rx=\"6\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M16 44h68\" stroke=\"#FFF3B0\" stroke-width=\"3\" stroke-linecap=\"round\"/><g stroke=\"#514168\" stroke-width=\"2.2\" stroke-linecap=\"round\"><path d=\"M20 38v11M28 38v6M36 38v11M44 38v6M52 38v11M60 38v6M68 38v11M76 38v6\"/></g><circle cx=\"80\" cy=\"57\" r=\"3\" fill=\"#FAF8F5\" stroke=\"#514168\" stroke-width=\"1.8\"/></g>",
  eraser: "<ellipse cx=\"50\" cy=\"94\" rx=\"30\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><g transform=\"rotate(-12 50 56)\"><rect x=\"18\" y=\"34\" width=\"64\" height=\"40\" rx=\"8\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M46 34h30q6 0 6 6v28q0 6-6 6H46z\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M26 42h14\" stroke=\"#FFFFFF\" stroke-width=\"3.2\" stroke-linecap=\"round\" opacity=\".85\"/><rect x=\"52\" y=\"42\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#A9D9FA\" opacity=\".6\"/></g>",
  newspaper: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"14\" y=\"18\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"24\" y=\"28\" width=\"52\" height=\"12\" rx=\"2\" fill=\"#C7C1DA\"/><rect x=\"24\" y=\"48\" width=\"24\" height=\"22\" rx=\"2\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"2.4\"/><path d=\"M54 50h22M54 58h22M54 66h16M24 78h52\" stroke=\"#9B93B5\" stroke-width=\"3.6\" stroke-linecap=\"round\"/>",
  envelope: "<ellipse cx=\"50\" cy=\"90\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"10\" y=\"30\" width=\"80\" height=\"56\" rx=\"8\" fill=\"#FFF9EF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M12 34l38 30l38-30\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 56c-3-4-9-1-5 5l5 5l5-5c4-6-2-9-5-5z\" fill=\"#FF7EB8\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  yogurtcup: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M22 36h56l-8 54H30z\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M24 54h52l-3 22H27z\" fill=\"#F8B9D5\" stroke=\"#514168\" stroke-width=\"3\"/><ellipse cx=\"50\" cy=\"36\" rx=\"28\" ry=\"9\" fill=\"#FF8CB8\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"65\" r=\"5.5\" fill=\"#FF8CB8\"/><path d=\"M36 44l3 38\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" opacity=\".7\"/>",
  tray: "<ellipse cx=\"50\" cy=\"90\" rx=\"40\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M9 56c-5 0-5 12 0 12h7V56z\" fill=\"#D9BFFD\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M91 56c5 0 5 12 0 12h-7V56z\" fill=\"#D9BFFD\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M12 62h76l-5 18a5 5 0 0 1-5 4H22a5 5 0 0 1-5-4z\" fill=\"#B996EA\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M16 44h68a5 5 0 0 1 5 4l3 14a4 4 0 0 1-4 5H12a4 4 0 0 1-4-5l3-14a5 5 0 0 1 5-4z\" fill=\"#D9BFFD\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M19 49h62a3 3 0 0 1 3 2.5l2 9.5a2.5 2.5 0 0 1-2.5 3H16.5a2.5 2.5 0 0 1-2.5-3l2-9.5A3 3 0 0 1 19 49z\" fill=\"#FFFDF7\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M26 57h48\" stroke=\"#EFEAF5\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M22 76h56\" stroke=\"#D9BFFD\" stroke-width=\"2.4\" stroke-linecap=\"round\" opacity=\".65\"/>",
  coaster: "<ellipse cx=\"50\" cy=\"84\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><ellipse cx=\"50\" cy=\"64\" rx=\"34\" ry=\"16\" fill=\"#B87F49\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"56\" rx=\"34\" ry=\"16\" fill=\"#D9A066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"56\" rx=\"25\" ry=\"11\" fill=\"#F2D2A9\" stroke=\"#514168\" stroke-width=\"1.8\"/><path d=\"M36 56l4-3 4 3-4 3zM50 53l4-3 4 3-4 3zM43 60l4-3 4 3-4 3z\" fill=\"#D9A066\" stroke=\"#514168\" stroke-width=\"1.2\"/><circle cx=\"28\" cy=\"58\" r=\"1.4\" fill=\"#8C5B32\" opacity=\".6\"/><circle cx=\"70\" cy=\"53\" r=\"1.5\" fill=\"#8C5B32\" opacity=\".6\"/><path d=\"M34 49a24 8 0 0 1 20-3\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.2\" stroke-linecap=\"round\" opacity=\".65\"/>",
  pitcher: "<ellipse cx=\"50\" cy=\"94\" rx=\"30\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M64 42c16 0 16 28 0 28\" fill=\"none\" stroke=\"#514168\" stroke-width=\"8\" stroke-linecap=\"round\"/><path d=\"M64 42c16 0 16 28 0 28\" fill=\"none\" stroke=\"#A9D9FA\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M24 30h40l4 52a8 8 0 0 1-8 8H34a8 8 0 0 1-8-8l2-42-8-10z\" fill=\"#EBF7FF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M28 54h38l2 28a8 8 0 0 1-8 8H34a8 8 0 0 1-8-8z\" fill=\"#A9D9FA\" opacity=\".8\"/><path d=\"M24 30h40l4 52a8 8 0 0 1-8 8H34a8 8 0 0 1-8-8l2-42-8-10z\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"44\" cy=\"30\" rx=\"20\" ry=\"4\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"44\" cy=\"64\" r=\"5\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M36 42v36\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".7\"/>",
  napkin: "<ellipse cx=\"50\" cy=\"92\" rx=\"34\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M16 74l34-44l34 44q2 10-10 12H26q-12-2-10-12z\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 30v56\" stroke=\"#FF7EB8\" stroke-width=\"3\" stroke-dasharray=\"5 5\"/><path d=\"M24 78h52\" stroke=\"#FFFFFF\" stroke-width=\"3.2\" stroke-linecap=\"round\" opacity=\".82\"/>",
  spatula: "<ellipse cx=\"50\" cy=\"94\" rx=\"22\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"45\" y=\"48\" width=\"10\" height=\"40\" rx=\"5\" fill=\"#F8B9D5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"33\" y=\"14\" width=\"34\" height=\"34\" rx=\"6\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"40\" y=\"21\" width=\"4\" height=\"18\" rx=\"2\" fill=\"#FFFDF7\" stroke=\"#514168\" stroke-width=\"1.4\"/><rect x=\"48\" y=\"21\" width=\"4\" height=\"18\" rx=\"2\" fill=\"#FFFDF7\" stroke=\"#514168\" stroke-width=\"1.4\"/><rect x=\"56\" y=\"21\" width=\"4\" height=\"18\" rx=\"2\" fill=\"#FFFDF7\" stroke=\"#514168\" stroke-width=\"1.4\"/><circle cx=\"50\" cy=\"82\" r=\"2.2\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"1.4\"/>",
  whisk: "<ellipse cx=\"50\" cy=\"94\" rx=\"20\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"44\" y=\"54\" width=\"12\" height=\"36\" rx=\"6\" fill=\"#F8B9D5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M47 60v22\" stroke=\"#FFFFFF\" stroke-width=\"2.2\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"50\" cy=\"84\" r=\"2.5\" fill=\"#FFF7E2\" stroke=\"#514168\" stroke-width=\"1.6\"/><rect x=\"43\" y=\"50\" width=\"14\" height=\"6\" rx=\"2.5\" fill=\"#E3DEEE\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M46 50C32 38 30 14 50 12c20 2 18 26 4 38\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M48 50C39 39 38 16 50 12c12 4 11 27 2 38\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 50V12\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M38 28c1-7 5-11 9-12\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2\" stroke-linecap=\"round\" opacity=\".8\"/>",
  funnel: "<ellipse cx=\"50\" cy=\"93\" rx=\"26\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M12 24h76L58 64v24H42V64z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"24\" rx=\"38\" ry=\"9\" fill=\"#FFF3B0\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M26 34l16 24\" stroke=\"#FFFFFF\" stroke-width=\"3.6\" stroke-linecap=\"round\" opacity=\".85\"/>",
  coin: "<ellipse cx=\"50\" cy=\"93\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><circle cx=\"50\" cy=\"54\" r=\"34\" fill=\"#FFD84D\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"54\" r=\"26\" fill=\"#FFE570\" stroke=\"#EAB833\" stroke-width=\"2.8\"/><path d=\"M50 38l4 9l10 1l-7 7l2 10l-9-5l-9 5l2-10l-7-7l10-1z\" fill=\"#F2B640\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  key: "<ellipse cx=\"50\" cy=\"72\" rx=\"34\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><circle cx=\"31\" cy=\"48\" r=\"20\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"31\" cy=\"48\" r=\"7.5\" fill=\"#FAF8F5\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M51 44h37v10h-8v12h-10V54h-6v8h-8v-8h-5z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  sunglasses: "<ellipse cx=\"50\" cy=\"76\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M16 42l8-10h12M84 42l-8-10H64\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M14 42h30l-2 16a10 10 0 0 1-10 8h-6a10 10 0 0 1-10-8z\" fill=\"#514168\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M56 42h30l-2 16a10 10 0 0 1-10 8h-6a10 10 0 0 1-10-8z\" fill=\"#514168\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M44 46c3-3 9-3 12 0\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M22 46l-2 12M64 46l-2 12\" stroke=\"#A9D9FA\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".7\"/><path d=\"M29 45l-2 10M71 45l-2 10\" stroke=\"#F8B9D5\" stroke-width=\"2\" stroke-linecap=\"round\" opacity=\".7\"/>",
  glasses: "<ellipse cx=\"50\" cy=\"76\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M14 46l8-10M86 46l-8-10\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"30\" cy=\"52\" r=\"16\" fill=\"#EBF7FF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"70\" cy=\"52\" r=\"16\" fill=\"#EBF7FF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M46 50c2-3 6-3 8 0\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M22 46a10 10 0 0 1 10-5M62 46a10 10 0 0 1 10-5\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"30\" cy=\"52\" r=\"16\" fill=\"none\" stroke=\"#FF8CB8\" stroke-width=\"3.2\"/><circle cx=\"70\" cy=\"52\" r=\"16\" fill=\"none\" stroke=\"#FF8CB8\" stroke-width=\"3.2\"/>",
  flashlight: "<ellipse cx=\"50\" cy=\"88\" rx=\"34\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M56 30l24-12l12 24l-24 12z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M14 68l42-38l14 14l-38 42q-6 6-14 0l-4-4q-6-6 0-14z\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"44\" cy=\"58\" r=\"5\" fill=\"#FF7B8E\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  blanket: "<ellipse cx=\"50\" cy=\"90\" rx=\"40\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M78 60h11M79 68h11M78 76h10\" fill=\"none\" stroke=\"#F8B9D5\" stroke-width=\"4.2\" stroke-linecap=\"round\"/><path d=\"M78 60h11M79 68h11M78 76h10\" fill=\"none\" stroke=\"#514168\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><rect x=\"12\" y=\"52\" width=\"68\" height=\"30\" rx=\"12\" fill=\"#CEB2F5\" stroke=\"#514168\" stroke-width=\"2.6\"/><path d=\"M16 62h62v10H16z\" fill=\"#FFF7EE\"/><rect x=\"12\" y=\"28\" width=\"68\" height=\"29\" rx=\"12\" fill=\"#E3D2FA\" stroke=\"#514168\" stroke-width=\"2.6\"/><rect x=\"13.3\" y=\"38\" width=\"65.4\" height=\"10\" fill=\"#FFC5DF\"/><path d=\"M22 33h48\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.4\" stroke-dasharray=\"4 4\" stroke-linecap=\"round\" opacity=\".85\"/><circle cx=\"30\" cy=\"43\" r=\"2.8\" fill=\"#FFE066\"/><circle cx=\"46\" cy=\"43\" r=\"2.8\" fill=\"#FFE066\"/><circle cx=\"62\" cy=\"43\" r=\"2.8\" fill=\"#FFE066\"/>",
  scarf: "<ellipse cx=\"50\" cy=\"94\" rx=\"32\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M52 46l18 4l6 34l-18 3z\" fill=\"#F28A9E\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M55 68l18-1M56 76l18-1\" stroke=\"#FFE58F\" stroke-width=\"4\"/><path d=\"M52 46l18 4l6 34l-18 3z\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M60 87l1 5M65 86l1 5M70 85l1 5M75 84l1 5\" stroke=\"#514168\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M36 44h20l-4 40H30z\" fill=\"#FF9FAF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M32 62h21M31 71h21\" stroke=\"#FFE58F\" stroke-width=\"4\"/><path d=\"M36 44h20l-4 40H30z\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M33 84v6M39 84v6M45 84v6M50 84v6\" stroke=\"#514168\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M22 26c0-9 12-13 28-13s28 4 28 13v11c0 11-12 16-28 16S22 48 22 37z\" fill=\"#FF9FAF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"24\" rx=\"18\" ry=\"6\" fill=\"#FAF8F5\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M32 34v13M41 37v14M50 38v14M59 37v14M68 34v13\" stroke=\"#E0768C\" stroke-width=\"2\" stroke-linecap=\"round\" opacity=\".65\"/><path d=\"M36 44h20v8c-4 3-16 3-20 0z\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  slipper: "<ellipse cx=\"50\" cy=\"86\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><ellipse cx=\"50\" cy=\"68\" rx=\"34\" ry=\"12\" fill=\"#E3DEEE\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M20 66c0-18 18-30 38-30 14 0 24 10 24 24 0 8-8 10-20 10H28c-5 0-8-2-8-4z\" fill=\"#F8B9D5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"62\" cy=\"46\" r=\"4\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"70\" cy=\"48\" r=\"3\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M54 36l-4-12c4-2 8 2 7 10zM66 37l2-12c4 0 7 4 4 12z\" fill=\"#F8B9D5\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"66\" cy=\"54\" r=\"1.8\" fill=\"#514168\"/><circle cx=\"73\" cy=\"54\" r=\"1.8\" fill=\"#514168\"/>",
  cap: "<ellipse cx=\"50\" cy=\"82\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M22 60c0-20 14-32 30-32s28 12 28 32z\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M22 60h58c8 0 12 4 12 8s-6 6-18 6H52c-10 0-20-6-30-14z\" fill=\"#7FB7EE\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"52\" cy=\"26\" r=\"4\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M52 28c-6 10-8 20-8 32M52 28c6 10 8 20 8 32\" fill=\"none\" stroke=\"#514168\" stroke-width=\"1.6\" opacity=\".45\"/><path d=\"M32 42a16 14 0 0 1 12-8\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".75\"/>",
  bag: "<ellipse cx=\"50\" cy=\"94\" rx=\"34\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M36 38V24a14 14 0 0 1 28 0v14\" fill=\"none\" stroke=\"#514168\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M36 38V24a14 14 0 0 1 28 0v14\" fill=\"none\" stroke=\"#FF8CB8\" stroke-width=\"3.4\" stroke-linecap=\"round\"/><path d=\"M22 36h56l6 48a6 6 0 0 1-6 6H22a6 6 0 0 1-6-6z\" fill=\"#F8B9D5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M22 36h56l1 10H21z\" fill=\"#FFD3E7\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"36\" cy=\"41\" r=\"2.2\" fill=\"#514168\"/><circle cx=\"64\" cy=\"41\" r=\"2.2\" fill=\"#514168\"/><path d=\"M50 58c-5-7-14-1-10 6 4 6 10 10 10 10s6-4 10-10c4-7-5-13-10-6z\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M25 52l-3 28\" stroke=\"#FFFFFF\" stroke-width=\"2.6\" stroke-linecap=\"round\" opacity=\".65\"/>",
  hanger: "<ellipse cx=\"50\" cy=\"84\" rx=\"34\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M50 34v-8q0-12 10-12t8 10\" fill=\"none\" stroke=\"#514168\" stroke-width=\"4.5\" stroke-linecap=\"round\"/><path d=\"M50 34L12 66q-6 6 2 10h72q8-4 2-10z\" fill=\"none\" stroke=\"#514168\" stroke-width=\"9.5\" stroke-linejoin=\"round\"/><path d=\"M50 34L12 66q-6 6 2 10h72q8-4 2-10z\" fill=\"none\" stroke=\"#CEB2F5\" stroke-width=\"4.5\" stroke-linejoin=\"round\"/>",
  soap: "<ellipse cx=\"50\" cy=\"88\" rx=\"34\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"20\" y=\"42\" width=\"60\" height=\"34\" rx=\"16\" fill=\"#F8B9D5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"28\" y=\"48\" width=\"44\" height=\"22\" rx=\"10\" fill=\"#FFD6E8\" stroke=\"#514168\" stroke-width=\"1.6\"/><circle cx=\"32\" cy=\"30\" r=\"6\" fill=\"#FFFFFF\" stroke=\"#A9D9FA\" stroke-width=\"2\"/><circle cx=\"46\" cy=\"20\" r=\"4.5\" fill=\"#FFFFFF\" stroke=\"#A9D9FA\" stroke-width=\"2\"/><circle cx=\"64\" cy=\"28\" r=\"7\" fill=\"#FFFFFF\" stroke=\"#A9D9FA\" stroke-width=\"2\"/><circle cx=\"76\" cy=\"40\" r=\"4\" fill=\"#FFFFFF\" stroke=\"#A9D9FA\" stroke-width=\"2\"/><path d=\"M35 58h24\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".7\"/>",
  remote: "<ellipse cx=\"50\" cy=\"94\" rx=\"22\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"34\" y=\"16\" width=\"32\" height=\"72\" rx=\"12\" fill=\"#E3DEEE\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"44\" cy=\"28\" r=\"4\" fill=\"#FF9F9F\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"56\" cy=\"28\" r=\"3\" fill=\"#A7E8C6\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"46\" r=\"10\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"46\" r=\"4\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"42\" cy=\"64\" r=\"2.6\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"1.4\"/><circle cx=\"50\" cy=\"64\" r=\"2.6\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"1.4\"/><circle cx=\"58\" cy=\"64\" r=\"2.6\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"1.4\"/><circle cx=\"42\" cy=\"74\" r=\"2.6\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"1.4\"/><circle cx=\"50\" cy=\"74\" r=\"2.6\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"1.4\"/><circle cx=\"58\" cy=\"74\" r=\"2.6\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"1.4\"/>",
  airplane: "<ellipse cx=\"50\" cy=\"88\" rx=\"34\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M16 54l16-6 36-18c6-3 14-1 16 4s-2 10-8 12L36 60l-12 8-6-2 4-8-8-2z\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M44 48l-14 26 10 2 18-24z\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M46 42L32 22l9-2 18 18z\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M22 50l-6-14 8-2 8 14z\" fill=\"#FF9F9F\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"62\" cy=\"41\" r=\"2.6\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"1.5\"/><circle cx=\"52\" cy=\"45\" r=\"2.6\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"1.5\"/><path d=\"M72 34c4 1 6 4 6 7\" fill=\"none\" stroke=\"#A9D9FA\" stroke-width=\"3\" stroke-linecap=\"round\"/>",
  boat: "<ellipse cx=\"50\" cy=\"90\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M18 60h64l-8 18a6 6 0 0 1-5 4H31a6 6 0 0 1-5-4z\" fill=\"#FF9F9F\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M20 66h60\" stroke=\"#FFE58F\" stroke-width=\"4\"/><path d=\"M18 60h64l-8 18a6 6 0 0 1-5 4H31a6 6 0 0 1-5-4z\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"60\" x2=\"50\" y2=\"16\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 18L76 52H50z\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M46 24L28 52h18z\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 16l10 4-10 4z\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M14 84q8-4 16 0t16 0 16 0 16 0 8-1\" fill=\"none\" stroke=\"#7FB7EE\" stroke-width=\"3\" stroke-linecap=\"round\"/>",
  rocket: "<ellipse cx=\"50\" cy=\"94\" rx=\"24\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M40 72l-10 14 14-6zM60 72l10 14-14-6z\" fill=\"#FF9F9F\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M43 76c0 9 7 14 7 14s7-5 7-14z\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M36 68V40c0-14 14-26 14-26s14 12 14 26v28a6 6 0 0 1-6 6H42a6 6 0 0 1-6-6z\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M39 28c4-8 11-14 11-14s7 6 11 14z\" fill=\"#FF9F9F\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"44\" r=\"9\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M45 40a5 5 0 0 1 6-1\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><rect x=\"36\" y=\"60\" width=\"28\" height=\"6\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  truck: "<ellipse cx=\"50\" cy=\"88\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"14\" y=\"34\" width=\"46\" height=\"40\" rx=\"6\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M60 44h16l10 14v16H60z\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M64 48h9l6 9H64z\" fill=\"#EBF7FF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"30\" cy=\"76\" r=\"10\" fill=\"#514168\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"30\" cy=\"76\" r=\"4.5\" fill=\"#E3DEEE\"/><circle cx=\"70\" cy=\"76\" r=\"10\" fill=\"#514168\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"70\" cy=\"76\" r=\"4.5\" fill=\"#E3DEEE\"/><rect x=\"20\" y=\"42\" width=\"32\" height=\"5\" rx=\"2.5\" fill=\"#FFFFFF\" opacity=\".65\"/><circle cx=\"84\" cy=\"64\" r=\"2.8\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"1.4\"/>",
  drum: "<ellipse cx=\"50\" cy=\"90\" rx=\"34\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"20\" y=\"42\" width=\"60\" height=\"36\" rx=\"8\" fill=\"#FF9F9F\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M20 52l15 24 15-24 15 24 15-24\" fill=\"none\" stroke=\"#FFE58F\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/><rect x=\"20\" y=\"42\" width=\"60\" height=\"36\" rx=\"8\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"42\" rx=\"30\" ry=\"11\" fill=\"#FFFDF7\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"42\" rx=\"22\" ry=\"7\" fill=\"#F2EEFA\"/><line x1=\"22\" y1=\"18\" x2=\"46\" y2=\"38\" stroke=\"#D9A066\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"78\" y1=\"18\" x2=\"54\" y2=\"38\" stroke=\"#D9A066\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"46\" cy=\"38\" r=\"4.5\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"54\" cy=\"38\" r=\"4.5\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  kite: "<ellipse cx=\"50\" cy=\"94\" rx=\"24\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M50 9l33 34l-33 36L17 43z\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 9l33 34H50z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M17 43h33v36z\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 9v70M17 43h66\" stroke=\"#514168\" stroke-width=\"2.2\"/><path d=\"M50 79q14 6 2 14\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M52 84l-6-3v6zM52 84l6-3v6z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  yoyo: "<ellipse cx=\"50\" cy=\"94\" rx=\"24\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M50 12c2 10-8 16-6 26\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"14\" r=\"4\" fill=\"none\" stroke=\"#FF8CB8\" stroke-width=\"2.4\"/><circle cx=\"50\" cy=\"60\" r=\"26\" fill=\"#DCC6F5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"60\" r=\"19\" fill=\"#FF9F9F\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"60\" r=\"12\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 52l2.3 4.8 5.2.7-3.8 3.6.9 5.2-4.6-2.5-4.6 2.5.9-5.2-3.8-3.6 5.2-.7z\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"1.4\"/><path d=\"M35 47a20 20 0 0 1 18-9\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".7\"/>",
  domino: "<ellipse cx=\"50\" cy=\"94\" rx=\"24\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"30\" y=\"16\" width=\"40\" height=\"72\" rx=\"8\" fill=\"#FFFDF7\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><line x1=\"34\" y1=\"52\" x2=\"66\" y2=\"52\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"41\" cy=\"26\" r=\"3.2\" fill=\"#FF9F9F\" stroke=\"#514168\" stroke-width=\"1.2\"/><circle cx=\"59\" cy=\"42\" r=\"3.2\" fill=\"#FF9F9F\" stroke=\"#514168\" stroke-width=\"1.2\"/><circle cx=\"50\" cy=\"34\" r=\"3.2\" fill=\"#FF9F9F\" stroke=\"#514168\" stroke-width=\"1.2\"/><circle cx=\"41\" cy=\"62\" r=\"3.2\" fill=\"#7FB7EE\" stroke=\"#514168\" stroke-width=\"1.2\"/><circle cx=\"59\" cy=\"62\" r=\"3.2\" fill=\"#7FB7EE\" stroke=\"#514168\" stroke-width=\"1.2\"/><circle cx=\"41\" cy=\"78\" r=\"3.2\" fill=\"#7FB7EE\" stroke=\"#514168\" stroke-width=\"1.2\"/><circle cx=\"59\" cy=\"78\" r=\"3.2\" fill=\"#7FB7EE\" stroke=\"#514168\" stroke-width=\"1.2\"/>",
  feather: "<ellipse cx=\"50\" cy=\"94\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M18 86q4-42 36-62q20-12 30-10q-2 26-26 48q-20 18-40 24z\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M14 91L74 26\" stroke=\"#FFFFFF\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><path d=\"M44 50l-4-16M58 40l14 4\" stroke=\"#514168\" stroke-width=\"2\" stroke-linecap=\"round\" opacity=\".4\"/>",
  clothespin: "<ellipse cx=\"50\" cy=\"92\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><g transform=\"rotate(-24 50 54)\"><rect x=\"20\" y=\"40\" width=\"60\" height=\"8\" rx=\"3\" fill=\"#D9A066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"20\" y=\"54\" width=\"60\" height=\"8\" rx=\"3\" fill=\"#F2D2A9\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"51\" r=\"6.5\" fill=\"#C7C1DA\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"51\" r=\"2.8\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M26 44h16\" stroke=\"#FFFFFF\" stroke-width=\"2\" stroke-linecap=\"round\" opacity=\".6\"/></g>",
  cone: "<ellipse cx=\"50\" cy=\"92\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><ellipse cx=\"50\" cy=\"83\" rx=\"39\" ry=\"10\" fill=\"#FF9F5A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M20 81L44 16q6-9 12 0l24 65z\" fill=\"#FFB35C\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M32 51h36l6 15H26z\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M34 38l8-20\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".7\"/>",
  beanbag: "<ellipse cx=\"50\" cy=\"92\" rx=\"34\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M18 42q0-15 15-15h34q15 0 15 15v32q0 14-15 14H33q-15 0-15-14z\" fill=\"#8AE0B5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"26\" y=\"36\" width=\"48\" height=\"44\" rx=\"10\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.6\" stroke-dasharray=\"5 4\"/><path d=\"M50 48l3 6l6.8 1l-5 4.8l1.2 6.8L50 63.4l-6 3.2l1.2-6.8l-5-4.8l6.8-1z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  cd: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><circle cx=\"50\" cy=\"54\" r=\"38\" fill=\"#D7EEFC\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 54L24 28a38 38 0 0 1 26-12z\" fill=\"#F8B9D5\" opacity=\".75\"/><path d=\"M50 54l26 26a38 38 0 0 1-26 12z\" fill=\"#A7E8C6\" opacity=\".75\"/><path d=\"M50 54l32-16a38 38 0 0 1-6 36z\" fill=\"#FFE58F\" opacity=\".6\"/><circle cx=\"50\" cy=\"54\" r=\"12\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"3.4\"/><circle cx=\"50\" cy=\"54\" r=\"38\" fill=\"none\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  ring: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M44 12h12v72H44z\" fill=\"#D9A066\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"14\" y=\"70\" width=\"72\" height=\"18\" rx=\"9\" fill=\"#FF9F9F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"20\" y=\"54\" width=\"60\" height=\"16\" rx=\"8\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"26\" y=\"38\" width=\"48\" height=\"16\" rx=\"8\" fill=\"#A7E8C6\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"32\" y=\"24\" width=\"36\" height=\"14\" rx=\"7\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  skateboard: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><circle cx=\"28\" cy=\"76\" r=\"10\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"72\" cy=\"76\" r=\"10\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"28\" cy=\"76\" r=\"3.5\" fill=\"#514168\"/><circle cx=\"72\" cy=\"76\" r=\"3.5\" fill=\"#514168\"/><path d=\"M8 52q4 14 20 14h44q16 0 20-14\" fill=\"none\" stroke=\"#514168\" stroke-width=\"14\" stroke-linecap=\"round\"/><path d=\"M8 52q4 14 20 14h44q16 0 20-14\" fill=\"none\" stroke=\"#A9D9FA\" stroke-width=\"7.5\" stroke-linecap=\"round\"/><path d=\"M36 66h28\" stroke=\"#FF8CB8\" stroke-width=\"7\" stroke-linecap=\"round\"/>",
  scooter: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M72 80V22H58\" fill=\"none\" stroke=\"#514168\" stroke-width=\"9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M72 80V22H58\" fill=\"none\" stroke=\"#FF8CB8\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M22 80h54\" stroke=\"#514168\" stroke-width=\"11\" stroke-linecap=\"round\"/><path d=\"M22 80h54\" stroke=\"#A7E8C6\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"22\" cy=\"82\" r=\"10\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"72\" cy=\"82\" r=\"10\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  bike: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><circle cx=\"24\" cy=\"72\" r=\"18\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"76\" cy=\"72\" r=\"18\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"24\" cy=\"72\" r=\"6\" fill=\"#C7C1DA\"/><circle cx=\"76\" cy=\"72\" r=\"6\" fill=\"#C7C1DA\"/><path d=\"M24 72l18-26h26l8 26M42 46l10 26M24 72h28\" fill=\"none\" stroke=\"#FF8CB8\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M34 40h18M68 46l4-16h12\" fill=\"none\" stroke=\"#514168\" stroke-width=\"5\" stroke-linecap=\"round\"/>",
  soccerball: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><circle cx=\"50\" cy=\"54\" r=\"36\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polygon points=\"50,38 64,48 59,64 41,64 36,48\" fill=\"#514168\"/><path d=\"M50 38V19M64 48l17-6M59 64l12 15M41 64L29 79M36 48l-17-6\" stroke=\"#514168\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><path d=\"M28 32q8-10 18-12\" fill=\"none\" stroke=\"#C7C1DA\" stroke-width=\"4\" stroke-linecap=\"round\"/>",
  basketball: "<ellipse cx=\"50\" cy=\"93\" rx=\"30\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><circle cx=\"50\" cy=\"54\" r=\"35\" fill=\"#FFB35C\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M15 54h70M50 19v70M25 28q25 26 0 52M75 28q-25 26 0 52\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.6\"/><path d=\"M27 32q8-9 18-11\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" opacity=\".7\"/>",
  football: "<ellipse cx=\"50\" cy=\"88\" rx=\"30\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><ellipse cx=\"50\" cy=\"54\" rx=\"34\" ry=\"21\" transform=\"rotate(-24 50 54)\" fill=\"#D9A066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M26 39l14 32M60 36l14 32\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"54\" rx=\"34\" ry=\"21\" transform=\"rotate(-24 50 54)\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M39 58l22-10M43 52l4 8M50 49l4 8M57 46l4 8\" stroke=\"#FFFFFF\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M34 41a24 12 0 0 1 20-8\" transform=\"rotate(-24 50 54)\" fill=\"none\" stroke=\"#F2D2A9\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".75\"/>",
  tennisball: "<ellipse cx=\"50\" cy=\"93\" rx=\"30\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><circle cx=\"50\" cy=\"54\" r=\"34\" fill=\"#D4F573\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M26 28q19 26 0 52M74 28q-19 26 0 52\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"54\" r=\"34\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M29 31q8-8 16-9\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.2\" stroke-linecap=\"round\" opacity=\".65\"/>",
  racket: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M24 88l22-26\" stroke=\"#514168\" stroke-width=\"11\" stroke-linecap=\"round\"/><path d=\"M24 88l22-26\" stroke=\"#FFE58F\" stroke-width=\"5\" stroke-linecap=\"round\"/><ellipse cx=\"62\" cy=\"40\" rx=\"24\" ry=\"28\" fill=\"#D7EEFC\" transform=\"rotate(38 62 40)\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M46 28l30 24M56 18l24 20M44 46l24-26M54 56l24-26\" stroke=\"#514168\" stroke-width=\"2\" opacity=\".45\"/>",
  jumprope: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M24 44c-10 28 8 46 26 46s36-18 26-46\" fill=\"none\" stroke=\"#514168\" stroke-width=\"10\" stroke-linecap=\"round\"/><path d=\"M24 44c-10 28 8 46 26 46s36-18 26-46\" fill=\"none\" stroke=\"#A9D9FA\" stroke-width=\"4.5\" stroke-linecap=\"round\"/><rect x=\"18\" y=\"14\" width=\"12\" height=\"32\" rx=\"6\" fill=\"#FF8CB8\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"70\" y=\"14\" width=\"12\" height=\"32\" rx=\"6\" fill=\"#FF8CB8\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  bowlingpin: "<ellipse cx=\"50\" cy=\"95\" rx=\"20\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M41 19q0-10 9-10t9 10q0 10-4 14l8 20q10 22-4 38H41q-14-16-4-38l8-20q-4-4-4-14z\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M41 33h18M39 41h22\" stroke=\"#FF7B8E\" stroke-width=\"4.8\" stroke-linecap=\"round\"/><path d=\"M41 62q-2 10 4 19\" fill=\"none\" stroke=\"#DCE6F5\" stroke-width=\"3.4\" stroke-linecap=\"round\"/>",
  shovel: "<ellipse cx=\"50\" cy=\"94\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M44 18h12v10H44z\" fill=\"#FF9F9F\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M38 14h24a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4H38a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4z\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"46\" y=\"24\" width=\"8\" height=\"30\" rx=\"3\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M32 52h36l-3 24a15 15 0 0 1-30 0z\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M38 56h10l-2 22a11 11 0 0 1-8-6z\" fill=\"#D5ECFC\" opacity=\".7\"/><path d=\"M32 52h36l-3 24a15 15 0 0 1-30 0z\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"60\" rx=\"10\" ry=\"3\" fill=\"#7FB7EE\" opacity=\".4\"/>",
  wateringcan: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M22 48L10 34l8-6 14 14\" fill=\"#A7E8C6\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M40 38q0-18 16-18t16 18\" fill=\"none\" stroke=\"#514168\" stroke-width=\"6\"/><rect x=\"32\" y=\"38\" width=\"44\" height=\"48\" rx=\"10\" fill=\"#A7E8C6\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"14\" cy=\"28\" r=\"7\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"2.6\"/>",
  unicorn: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M46 25l8-18l5 20z\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M49 20l6-3M48 24l7-2\" stroke=\"#F4B942\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><path d=\"M38 26c-4-9-11-6-9 2c2 5 7 5 9 4z\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.2\"/><path d=\"M32 30c-9 6-11 20-3 30c-2-10 3-17 10-20z\" fill=\"#FF8CC2\" stroke=\"#514168\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M29 44c-6 7-5 17 2 22c-1-8 3-14 8-17z\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M28 56c-10-4-10-18-1-28c10-11 27-11 35 1c11 4 16 14 13 24c-2 7-9 11-16 10v22c0 4-4 6-8 6h-1c-4 0-7-2-7-6v-6h-6v6c0 4-3 6-7 6h-1c-4 0-8-2-8-6V68c-2-4-2-8 1-12z\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><path d=\"M51 39c1 4 4 5 7 4\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"53.5\" cy=\"36.5\" r=\"2.2\" fill=\"#514168\"/><circle cx=\"52.8\" cy=\"35.8\" r=\".8\" fill=\"#FFFFFF\"/><ellipse cx=\"59\" cy=\"43\" rx=\"3.4\" ry=\"2\" fill=\"#FF9FC9\" opacity=\".65\"/><ellipse cx=\"67.5\" cy=\"41.5\" rx=\"5.5\" ry=\"4.5\" fill=\"#FFE6F1\" stroke=\"#514168\" stroke-width=\"2\"/><circle cx=\"69\" cy=\"41\" r=\"1.1\" fill=\"#514168\"/><path d=\"M35 83h10M50 83h9\" stroke=\"#DCC6F5\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M77 20l1.5 3.5l3.5 1.5l-3.5 1.5l-1.5 3.5l-1.5-3.5l-3.5-1.5l3.5-1.5z\" fill=\"#FFE066\"/>",
  frog: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><circle cx=\"34\" cy=\"30\" r=\"11\" fill=\"#A7E8C6\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"66\" cy=\"30\" r=\"11\" fill=\"#A7E8C6\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"60\" rx=\"34\" ry=\"26\" fill=\"#A7E8C6\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"68\" rx=\"20\" ry=\"13\" fill=\"#D8F5E6\"/><circle cx=\"34\" cy=\"30\" r=\"4\" fill=\"#514168\"/><circle cx=\"66\" cy=\"30\" r=\"4\" fill=\"#514168\"/><path d=\"M38 56q12 10 24 0\" fill=\"none\" stroke=\"#514168\" stroke-width=\"3.2\" stroke-linecap=\"round\"/>",
  actionfigure: "<ellipse cx=\"50\" cy=\"95\" rx=\"28\" ry=\"3.8\" fill=\"#514168\" opacity=\".14\"/><path d=\"M38 44L16 79q18 8 34 3q16 5 34-3L62 44z\" fill=\"#FF6B81\" stroke=\"#514168\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M40 69h8v17h-8zM52 69h8v17h-8z\" fill=\"#5DA3FA\" stroke=\"#514168\" stroke-width=\"2.3\" stroke-linejoin=\"round\"/><path d=\"M38 82h11v6q0 3-4 3h-6q-3 0-3-3zM51 82h11v6q0 3-4 3h-6q-3 0-3-3z\" fill=\"#FF6B81\" stroke=\"#514168\" stroke-width=\"2.3\" stroke-linejoin=\"round\"/><path d=\"M37 46Q26 42 23 32\" fill=\"none\" stroke=\"#514168\" stroke-width=\"9.5\" stroke-linecap=\"round\"/><path d=\"M37 46Q26 42 23 32\" fill=\"none\" stroke=\"#7FB7EE\" stroke-width=\"4.8\" stroke-linecap=\"round\"/><circle cx=\"22.5\" cy=\"31\" r=\"4.5\" fill=\"#FF6B81\" stroke=\"#514168\" stroke-width=\"2.2\"/><path d=\"M63 46Q73 50 70 61\" fill=\"none\" stroke=\"#514168\" stroke-width=\"9.5\" stroke-linecap=\"round\"/><path d=\"M63 46Q73 50 70 61\" fill=\"none\" stroke=\"#7FB7EE\" stroke-width=\"4.8\" stroke-linecap=\"round\"/><circle cx=\"69.5\" cy=\"61.5\" r=\"4.5\" fill=\"#FF6B81\" stroke=\"#514168\" stroke-width=\"2.2\"/><path d=\"M34 44h32l-4 27H38z\" fill=\"#7FB7EE\" stroke=\"#514168\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><rect x=\"37\" y=\"64\" width=\"26\" height=\"6\" rx=\"2.5\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\"/><path d=\"M50 47l2.5 5l5.5 .7l-4 3.8l1 5.5l-5-2.7l-5 2.7l1-5.5l-4-3.8l5.5-.7z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><rect x=\"46.5\" y=\"38\" width=\"7\" height=\"7\" rx=\"2\" fill=\"#FAD6BE\" stroke=\"#514168\" stroke-width=\"2\"/><ellipse cx=\"50\" cy=\"26.5\" rx=\"13.5\" ry=\"12.5\" fill=\"#FAD6BE\" stroke=\"#514168\" stroke-width=\"2.5\"/><path d=\"M36 25c0-10 7-15 14-15s14 5 14 15l-4-4l-4 3l-5-4l-5 4l-4-3z\" fill=\"#6F4E37\" stroke=\"#514168\" stroke-width=\"2.3\" stroke-linejoin=\"round\"/><path d=\"M38 24.5h24v6.5q-6 1.5-10-1q-2-1.5-4 0q-4 2.5-10 1z\" fill=\"#FF6B81\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\"/><ellipse cx=\"44.2\" cy=\"27.2\" rx=\"2.4\" ry=\"1.9\" fill=\"#FFFFFF\"/><ellipse cx=\"55.8\" cy=\"27.2\" rx=\"2.4\" ry=\"1.9\" fill=\"#FFFFFF\"/><circle cx=\"44.5\" cy=\"27.2\" r=\"1.2\" fill=\"#514168\"/><circle cx=\"55.5\" cy=\"27.2\" r=\"1.2\" fill=\"#514168\"/><path d=\"M46 33.8q4 3 8 0\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2\" stroke-linecap=\"round\"/>",
  puppet: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M26 92V44q0-28 24-28t24 28v48z\" fill=\"#F8B9D5\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M16 56l14 6M84 56l-14 6\" stroke=\"#F8B9D5\" stroke-width=\"14\" stroke-linecap=\"round\"/><circle cx=\"40\" cy=\"34\" r=\"7\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"3\"/><circle cx=\"60\" cy=\"34\" r=\"7\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"3\"/><circle cx=\"41\" cy=\"35\" r=\"3\" fill=\"#514168\"/><circle cx=\"61\" cy=\"35\" r=\"3\" fill=\"#514168\"/><path d=\"M36 52q14 12 28 0\" fill=\"#FF8CB8\" stroke=\"#514168\" stroke-width=\"3\" stroke-linecap=\"round\"/>",
  tent: "<ellipse cx=\"50\" cy=\"93\" rx=\"40\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M40 8l10 14l10-14\" fill=\"none\" stroke=\"#D9A066\" stroke-width=\"4.5\" stroke-linecap=\"round\"/><path d=\"M50 14L12 88h76z\" fill=\"#FFE570\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 14L26 88h14L50 40l10 48h14z\" fill=\"#FF9FC9\" opacity=\".65\"/><path d=\"M50 38L35 88h30z\" fill=\"#514168\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 38l-6 50\" stroke=\"#7CC4F8\" stroke-width=\"2.4\" opacity=\".6\"/>",
  magicwand: "<ellipse cx=\"50\" cy=\"94\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M19 88l49-49\" stroke=\"#514168\" stroke-width=\"11\" stroke-linecap=\"round\"/><path d=\"M19 88l49-49\" stroke=\"#CEB2F5\" stroke-width=\"5.5\" stroke-linecap=\"round\"/><path d=\"M72 10l6 12l13 2l-9.5 9.2l2.2 13l-11.7-6.2l-11.7 6.2l2.2-13L53 24l13-2z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"72\" cy=\"29\" r=\"4\" fill=\"#FFFFFF\" opacity=\".8\"/><path d=\"M36 28l1.6 3.4l3.4 1.6l-3.4 1.6l-1.6 3.4l-1.6-3.4l-3.4-1.6l3.4-1.6z\" fill=\"#FF8CC2\"/><circle cx=\"24\" cy=\"48\" r=\"2.6\" fill=\"#7CC4F8\"/><circle cx=\"84\" cy=\"62\" r=\"2.6\" fill=\"#FFE066\"/>",
  bubblewand: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M34 90l22-38\" stroke=\"#FF8CB8\" stroke-width=\"8\" stroke-linecap=\"round\"/><circle cx=\"62\" cy=\"38\" r=\"16\" fill=\"none\" stroke=\"#514168\" stroke-width=\"9\"/><circle cx=\"62\" cy=\"38\" r=\"16\" fill=\"none\" stroke=\"#FF8CB8\" stroke-width=\"4.5\"/><circle cx=\"24\" cy=\"24\" r=\"10\" fill=\"#D7EEFC\" stroke=\"#514168\" stroke-width=\"2.8\"/><circle cx=\"38\" cy=\"40\" r=\"6\" fill=\"#F8B9D5\" stroke=\"#514168\" stroke-width=\"2.4\"/>",
  pinwheel: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M50 48v44\" stroke=\"#D9A066\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M50 44L28 16h26z\" fill=\"#FF9F9F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 44l28-22v26z\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 44l22 28H46z\" fill=\"#A7E8C6\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 44L22 66V40z\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"44\" r=\"7\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"3\"/>",
  magnifying: "<ellipse cx=\"50\" cy=\"94\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><g transform=\"rotate(42 42 40)\"><rect x=\"64\" y=\"34\" width=\"9\" height=\"12\" rx=\"2\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"72\" y=\"33\" width=\"28\" height=\"14\" rx=\"6\" fill=\"#D9A066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M78 37h15\" stroke=\"#F2D2A9\" stroke-width=\"2.6\" stroke-linecap=\"round\" opacity=\".75\"/></g><circle cx=\"42\" cy=\"40\" r=\"24\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"42\" cy=\"40\" r=\"18\" fill=\"#EBF7FF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M30 34a13 13 0 0 1 13-9\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"33\" cy=\"44\" r=\"2.2\" fill=\"#FFFFFF\" opacity=\".9\"/>",
  binoculars: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"12\" y=\"34\" width=\"32\" height=\"52\" rx=\"10\" fill=\"#6F6A86\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"56\" y=\"34\" width=\"32\" height=\"52\" rx=\"10\" fill=\"#6F6A86\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"40\" y=\"42\" width=\"20\" height=\"16\" rx=\"4\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"28\" cy=\"80\" rx=\"14\" ry=\"8\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"3\"/><ellipse cx=\"72\" cy=\"80\" rx=\"14\" ry=\"8\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"3\"/>",
  walkietalkie: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M36 28V10\" stroke=\"#514168\" stroke-width=\"6\" stroke-linecap=\"round\"/><rect x=\"28\" y=\"26\" width=\"44\" height=\"66\" rx=\"10\" fill=\"#A7E8C6\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"36\" y=\"36\" width=\"28\" height=\"20\" rx=\"4\" fill=\"#D7EEFC\" stroke=\"#514168\" stroke-width=\"2.6\"/><path d=\"M36 68h28M36 76h28\" stroke=\"#514168\" stroke-width=\"3.6\" stroke-linecap=\"round\"/>",
  stethoscope: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M26 22v22q0 24 24 24t24-24V22\" fill=\"none\" stroke=\"#514168\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M50 68v10q0 12 16 12t16-12\" fill=\"none\" stroke=\"#514168\" stroke-width=\"6\" stroke-linecap=\"round\"/><circle cx=\"82\" cy=\"70\" r=\"10\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"26\" cy=\"20\" r=\"5\" fill=\"#FF8CB8\"/><circle cx=\"74\" cy=\"20\" r=\"5\" fill=\"#FF8CB8\"/>",
  xylophone: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"10\" y=\"26\" width=\"16\" height=\"58\" rx=\"6\" fill=\"#FF9F9F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"30\" y=\"30\" width=\"16\" height=\"52\" rx=\"6\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"50\" y=\"34\" width=\"16\" height=\"46\" rx=\"6\" fill=\"#A7E8C6\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"70\" y=\"38\" width=\"16\" height=\"40\" rx=\"6\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"18\" cy=\"40\" r=\"3\" fill=\"#514168\"/><circle cx=\"38\" cy=\"42\" r=\"3\" fill=\"#514168\"/><circle cx=\"58\" cy=\"45\" r=\"3\" fill=\"#514168\"/><circle cx=\"78\" cy=\"48\" r=\"3\" fill=\"#514168\"/>",
  tambourine: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><ellipse cx=\"50\" cy=\"56\" rx=\"38\" ry=\"28\" fill=\"#E8B87A\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"52\" rx=\"28\" ry=\"18\" fill=\"#FFF9EF\" stroke=\"#514168\" stroke-width=\"3\"/><circle cx=\"20\" cy=\"52\" r=\"6\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"2.6\"/><circle cx=\"80\" cy=\"52\" r=\"6\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"2.6\"/><circle cx=\"50\" cy=\"26\" r=\"6\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"2.6\"/><circle cx=\"50\" cy=\"84\" r=\"6\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"2.6\"/>",
  maraca: "<ellipse cx=\"50\" cy=\"94\" rx=\"24\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M22 86l24-24\" stroke=\"#514168\" stroke-width=\"12\" stroke-linecap=\"round\"/><path d=\"M22 86l24-24\" stroke=\"#D9A066\" stroke-width=\"6.5\" stroke-linecap=\"round\"/><ellipse cx=\"62\" cy=\"38\" rx=\"26\" ry=\"22\" transform=\"rotate(-45 62 38)\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M44 35l22 22M52 24l24 24\" stroke=\"#FF7EB8\" stroke-width=\"5.2\" stroke-linecap=\"round\"/><circle cx=\"52\" cy=\"48\" r=\"3\" fill=\"#7DE0B8\"/><circle cx=\"70\" cy=\"30\" r=\"3\" fill=\"#7CC4F8\"/>",
  whistle: "<ellipse cx=\"50\" cy=\"88\" rx=\"34\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M12 46h46a23 23 0 1 1-14 30H22L12 62z\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"62\" cy=\"57\" r=\"7.5\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"34\" y=\"38\" width=\"13\" height=\"10\" rx=\"2.5\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M22 54h18\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".75\"/>",
  bell: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><circle cx=\"50\" cy=\"18\" r=\"7\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M22 72q0-46 28-46t28 46z\" fill=\"#FFD84D\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"14\" y=\"70\" width=\"72\" height=\"12\" rx=\"6\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"86\" r=\"8\" fill=\"#F2B640\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  megaphone: "<ellipse cx=\"50\" cy=\"94\" rx=\"30\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"32\" y=\"61\" width=\"14\" height=\"27\" rx=\"6\" fill=\"#514168\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M12 46h22l44-22v56L34 58H12z\" fill=\"#FF8DA1\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"78\" cy=\"52\" rx=\"8.5\" ry=\"28\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"78\" cy=\"52\" rx=\"3.5\" ry=\"11\" fill=\"#F2B640\"/><path d=\"M89 36l6-4M91 52h7M89 68l6 4\" stroke=\"#FFE066\" stroke-width=\"3.2\" stroke-linecap=\"round\"/>",
  spinner: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><circle cx=\"50\" cy=\"24\" r=\"16\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"24\" cy=\"70\" r=\"16\" fill=\"#F8B9D5\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"76\" cy=\"70\" r=\"16\" fill=\"#A7E8C6\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"54\" r=\"18\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"54\" r=\"7\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"3\"/>",
  popit: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"14\" y=\"18\" width=\"72\" height=\"72\" rx=\"14\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"18\" y=\"22\" width=\"64\" height=\"20\" rx=\"8\" fill=\"#FF9F9F\"/><rect x=\"18\" y=\"44\" width=\"64\" height=\"20\" rx=\"8\" fill=\"#FFE58F\"/><rect x=\"18\" y=\"66\" width=\"64\" height=\"20\" rx=\"8\" fill=\"#A7E8C6\"/><circle cx=\"32\" cy=\"32\" r=\"7\" fill=\"#FFFFFF\" opacity=\".55\" stroke=\"#514168\" stroke-width=\"2.4\"/><circle cx=\"50\" cy=\"32\" r=\"7\" fill=\"#FFFFFF\" opacity=\".55\" stroke=\"#514168\" stroke-width=\"2.4\"/><circle cx=\"68\" cy=\"32\" r=\"7\" fill=\"#FFFFFF\" opacity=\".55\" stroke=\"#514168\" stroke-width=\"2.4\"/><circle cx=\"32\" cy=\"54\" r=\"7\" fill=\"#FFFFFF\" opacity=\".55\" stroke=\"#514168\" stroke-width=\"2.4\"/><circle cx=\"50\" cy=\"54\" r=\"7\" fill=\"#FFFFFF\" opacity=\".55\" stroke=\"#514168\" stroke-width=\"2.4\"/><circle cx=\"68\" cy=\"54\" r=\"7\" fill=\"#FFFFFF\" opacity=\".55\" stroke=\"#514168\" stroke-width=\"2.4\"/><circle cx=\"32\" cy=\"76\" r=\"7\" fill=\"#FFFFFF\" opacity=\".55\" stroke=\"#514168\" stroke-width=\"2.4\"/><circle cx=\"50\" cy=\"76\" r=\"7\" fill=\"#FFFFFF\" opacity=\".55\" stroke=\"#514168\" stroke-width=\"2.4\"/><circle cx=\"68\" cy=\"76\" r=\"7\" fill=\"#FFFFFF\" opacity=\".55\" stroke=\"#514168\" stroke-width=\"2.4\"/>",
  rubikscube: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"18\" y=\"18\" width=\"64\" height=\"64\" rx=\"10\" fill=\"#514168\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"22\" y=\"22\" width=\"17\" height=\"17\" rx=\"3\" fill=\"#FF9F9F\"/><rect x=\"41.5\" y=\"22\" width=\"17\" height=\"17\" rx=\"3\" fill=\"#FFE58F\"/><rect x=\"61\" y=\"22\" width=\"17\" height=\"17\" rx=\"3\" fill=\"#A9D9FA\"/><rect x=\"22\" y=\"41.5\" width=\"17\" height=\"17\" rx=\"3\" fill=\"#A7E8C6\"/><rect x=\"41.5\" y=\"41.5\" width=\"17\" height=\"17\" rx=\"3\" fill=\"#FFFFFF\"/><rect x=\"61\" y=\"41.5\" width=\"17\" height=\"17\" rx=\"3\" fill=\"#FF9F9F\"/><rect x=\"22\" y=\"61\" width=\"17\" height=\"17\" rx=\"3\" fill=\"#FFE58F\"/><rect x=\"41.5\" y=\"61\" width=\"17\" height=\"17\" rx=\"3\" fill=\"#A9D9FA\"/><rect x=\"61\" y=\"61\" width=\"17\" height=\"17\" rx=\"3\" fill=\"#A7E8C6\"/>",
  playdoh: "<ellipse cx=\"50\" cy=\"94\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><g transform=\"rotate(-14 68 25)\"><ellipse cx=\"68\" cy=\"24\" rx=\"19\" ry=\"7\" fill=\"#FF7B8E\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"49\" y=\"18\" width=\"38\" height=\"8\" rx=\"3\" fill=\"#FF98A8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"68\" cy=\"18\" rx=\"19\" ry=\"6.5\" fill=\"#FF6B81\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M56 17q6-3 14-2\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.2\" stroke-linecap=\"round\" opacity=\".7\"/></g><path d=\"M28 42c-2-11 6-19 16-17c3-10 18-11 21-2c10-1 14 9 9 19z\" fill=\"#7DE0B8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M35 42c-1-8 6-13 13-11c4-6 14-5 15 3c5 1 6 5 4 8z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M40 24c4-5 10-6 14-3\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.6\" stroke-linecap=\"round\" opacity=\".8\"/><path d=\"M33 34q4-4 9-3\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2\" stroke-linecap=\"round\" opacity=\".75\"/><path d=\"M20 42h60l-6 46q-1 5-6 5H32q-5 0-6-5z\" fill=\"#FFE570\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M25 46l5 42h7l-4-42z\" fill=\"#FFF3B0\" opacity=\".75\"/><path d=\"M68 46l-4 42h6l5-42z\" fill=\"#F2C84B\" opacity=\".55\"/><path d=\"M26 57q24 8 48 0l-2.5 20q-21.5 7-43 0z\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M29.5 60q20.5 6.5 41 0l-1.5 13q-19 5.5-38 0z\" fill=\"#6EC1F6\"/><circle cx=\"38\" cy=\"67\" r=\"4\" fill=\"#FF7B8E\" stroke=\"#FFFFFF\" stroke-width=\"1.3\"/><circle cx=\"50\" cy=\"69\" r=\"4.5\" fill=\"#FFE570\" stroke=\"#FFFFFF\" stroke-width=\"1.3\"/><circle cx=\"62\" cy=\"67\" r=\"4\" fill=\"#7DE0B8\" stroke=\"#FFFFFF\" stroke-width=\"1.3\"/><rect x=\"17\" y=\"38\" width=\"66\" height=\"9\" rx=\"4.5\" fill=\"#FFF099\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M77 77l3.2 5.4l6.2 1.2l-4.2 4.6l.8 6.2l-6-2.8l-6 2.8l.8-6.2l-4.2-4.6l6.2-1.2z\" fill=\"#FF8CC2\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"20\" cy=\"87\" r=\"6.5\" fill=\"#C9A8F5\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M17.5 84.5q2-2.2 4-1.5\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>",
  slime: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M24 38h52v46q0 8-8 8H32q-8 0-8-8z\" fill=\"#D7EEFC\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M24 44q8 14 18 4t18 6t16-8v38q0 8-8 8H32q-8 0-8-8z\" fill=\"#A7E8C6\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"28\" y=\"18\" width=\"44\" height=\"18\" rx=\"6\" fill=\"#DCC6F5\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  chesspiece: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><circle cx=\"50\" cy=\"24\" r=\"13\" fill=\"#E8B87A\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M36 42h28l8 38H28z\" fill=\"#D9A066\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"22\" y=\"78\" width=\"56\" height=\"12\" rx=\"6\" fill=\"#E8B87A\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  checker: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><ellipse cx=\"50\" cy=\"70\" rx=\"34\" ry=\"14\" fill=\"#514168\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"54\" rx=\"34\" ry=\"14\" fill=\"#FF9F9F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"40\" rx=\"34\" ry=\"14\" fill=\"#FFB8B8\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"40\" rx=\"22\" ry=\"8\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.6\" stroke-dasharray=\"4 4\"/>",
  piggybank: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"30\" y=\"74\" width=\"12\" height=\"16\" rx=\"4\" fill=\"#F8B9D5\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"58\" y=\"74\" width=\"12\" height=\"16\" rx=\"4\" fill=\"#F8B9D5\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"56\" rx=\"34\" ry=\"26\" fill=\"#F8B9D5\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"40\" y=\"34\" width=\"20\" height=\"5\" rx=\"2.5\" fill=\"#514168\"/><ellipse cx=\"78\" cy=\"58\" rx=\"11\" ry=\"10\" fill=\"#FF8CB8\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"62\" cy=\"48\" r=\"3\" fill=\"#514168\"/><path d=\"M34 38l-6-14 14 8\" fill=\"#F8B9D5\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  toothpaste: "<ellipse cx=\"50\" cy=\"94\" rx=\"30\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><g transform=\"rotate(24 50 52)\"><path d=\"M50 20c-8 0-11-5-7-9c3-3 7 1 11-1c4-2 5 3 2 6c-2 2-3 4-6 4z\" fill=\"#A7E8C6\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M46 13c3-1 5 1 8 0\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2\" stroke-linecap=\"round\"/><rect x=\"43\" y=\"20\" width=\"14\" height=\"9\" rx=\"2\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><line x1=\"44\" y1=\"24\" x2=\"56\" y2=\"24\" stroke=\"#514168\" stroke-width=\"1.6\"/><path d=\"M40 29h20l9 48H31z\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M36.8 46h26.4l1.7 9H35.1z\" fill=\"#A9D9FA\"/><path d=\"M34.4 59h31.2l1.7 9H32.7z\" fill=\"#A7E8C6\"/><path d=\"M40 29h20l9 48H31z\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"41\" r=\"4\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M43 35l-4 32\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".8\"/><rect x=\"29\" y=\"76\" width=\"42\" height=\"10\" rx=\"3\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M36 77v8M43 77v8M50 77v8M57 77v8M64 77v8\" stroke=\"#514168\" stroke-width=\"1.6\" stroke-linecap=\"round\" opacity=\".55\"/></g>",
  shampoo: "<ellipse cx=\"50\" cy=\"94\" rx=\"26\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"46\" y=\"18\" width=\"8\" height=\"10\" rx=\"2\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M36 16c0-4 3-6 9-6h18c6 0 11 2 14 7l-6 2c-2-2-5-3-10-3H36z\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"39\" y=\"25\" width=\"22\" height=\"9\" rx=\"3\" fill=\"#FFFDF7\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><line x1=\"45\" y1=\"26\" x2=\"45\" y2=\"33\" stroke=\"#514168\" stroke-width=\"1.4\" opacity=\".5\"/><line x1=\"50\" y1=\"26\" x2=\"50\" y2=\"33\" stroke=\"#514168\" stroke-width=\"1.4\" opacity=\".5\"/><line x1=\"55\" y1=\"26\" x2=\"55\" y2=\"33\" stroke=\"#514168\" stroke-width=\"1.4\" opacity=\".5\"/><path d=\"M38 34h24c10 0 16 8 16 20v24c0 8-6 13-14 13H36c-8 0-14-5-14-13V54c0-12 6-20 16-20z\" fill=\"#CEB2F5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M32 45c-2 5-3 12-3 22\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.2\" stroke-linecap=\"round\" opacity=\".7\"/><rect x=\"32\" y=\"49\" width=\"36\" height=\"29\" rx=\"7\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 53c-4 5-6 8-6 11a6 6 0 0 0 12 0c0-3-2-6-6-11z\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"1.4\"/><path d=\"M40 72h20\" stroke=\"#FF8CC2\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><circle cx=\"75\" cy=\"28\" r=\"3.2\" fill=\"#EBF7FF\" stroke=\"#7CC4F8\" stroke-width=\"1.6\"/><circle cx=\"84\" cy=\"37\" r=\"4.8\" fill=\"#FFFFFF\" stroke=\"#A9D9FA\" stroke-width=\"1.8\"/><circle cx=\"20\" cy=\"40\" r=\"3.8\" fill=\"#FFFFFF\" stroke=\"#A9D9FA\" stroke-width=\"1.8\"/>",
  hairclip: "<ellipse cx=\"50\" cy=\"80\" rx=\"34\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><g transform=\"rotate(-18 50 52)\"><path d=\"M18 56h64a4 4 0 0 1 0 6H28c-6 0-10-2-10-6z\" fill=\"#DCE5F0\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M12 52c0-7 10-14 26-14h34c11 0 18 6 18 14s-7 14-18 14H38c-16 0-26-7-26-14z\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M24 52c0-3 6-6 18-6h20a6 6 0 0 1 0 12H42c-12 0-18-3-18-6z\" fill=\"#FFF7FB\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"33\" y=\"49.5\" width=\"32\" height=\"5\" rx=\"2.5\" fill=\"#DCE5F0\" stroke=\"#514168\" stroke-width=\"1.5\"/><path d=\"M34 42h30\" stroke=\"#FFFFFF\" stroke-width=\"2.6\" stroke-linecap=\"round\" opacity=\".8\"/><path d=\"M77 42l2 4.2l4.6.7l-3.3 3.2l.8 4.6l-4.1-2.2l-4.1 2.2l.8-4.6l-3.3-3.2l4.6-.7z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/></g>",
  scrunchie: "<ellipse cx=\"50\" cy=\"92\" rx=\"30\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M79.0 52.0Q86.7 61.8 75.1 66.5Q76.9 78.9 64.5 77.1Q59.8 88.7 50.0 81.0Q40.2 88.7 35.5 77.1Q23.1 78.9 24.9 66.5Q13.3 61.8 21.0 52.0Q13.3 42.2 24.9 37.5Q23.1 25.1 35.5 26.9Q40.2 15.3 50.0 23.0Q59.8 15.3 64.5 26.9Q76.9 25.1 75.1 37.5Q86.7 42.2 79.0 52.0Z\" fill=\"#FFAED2\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><line x1=\"66.0\" y1=\"52.0\" x2=\"76.0\" y2=\"52.0\" stroke=\"#E377A8\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"63.9\" y1=\"60.0\" x2=\"72.5\" y2=\"65.0\" stroke=\"#E377A8\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"58.0\" y1=\"65.9\" x2=\"63.0\" y2=\"74.5\" stroke=\"#E377A8\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"68.0\" x2=\"50.0\" y2=\"78.0\" stroke=\"#E377A8\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"42.0\" y1=\"65.9\" x2=\"37.0\" y2=\"74.5\" stroke=\"#E377A8\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"36.1\" y1=\"60.0\" x2=\"27.5\" y2=\"65.0\" stroke=\"#E377A8\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"34.0\" y1=\"52.0\" x2=\"24.0\" y2=\"52.0\" stroke=\"#E377A8\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"36.1\" y1=\"44.0\" x2=\"27.5\" y2=\"39.0\" stroke=\"#E377A8\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"42.0\" y1=\"38.1\" x2=\"37.0\" y2=\"29.5\" stroke=\"#E377A8\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"36.0\" x2=\"50.0\" y2=\"26.0\" stroke=\"#E377A8\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"58.0\" y1=\"38.1\" x2=\"63.0\" y2=\"29.5\" stroke=\"#E377A8\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"63.9\" y1=\"44.0\" x2=\"72.5\" y2=\"39.0\" stroke=\"#E377A8\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M32 32a24 24 0 0 1 20-8\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".75\"/><circle cx=\"50\" cy=\"52\" r=\"14\" fill=\"#FAF8F5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  watch: "<ellipse cx=\"50\" cy=\"94\" rx=\"20\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"38\" y=\"8\" width=\"24\" height=\"84\" rx=\"8\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"50\" r=\"24\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"50\" r=\"19\" fill=\"#F0F7FF\" stroke=\"#A9D9FA\" stroke-width=\"2\"/><path d=\"M50 50V36M50 50l10 6\" stroke=\"#514168\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"50\" r=\"3\" fill=\"#FF7EB8\"/>",
  belt: "<ellipse cx=\"50\" cy=\"72\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"14\" y=\"42\" width=\"72\" height=\"24\" rx=\"5\" fill=\"#D9A066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"36\" y=\"34\" width=\"28\" height=\"40\" rx=\"6\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"44\" y=\"42\" width=\"12\" height=\"24\" rx=\"3\" fill=\"#FAF8F5\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"72\" cy=\"54\" r=\"2.8\" fill=\"#514168\"/><circle cx=\"26\" cy=\"54\" r=\"2.8\" fill=\"#514168\"/>",
  boots: "<ellipse cx=\"50\" cy=\"94\" rx=\"32\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M27 20h31v44h18q12 0 12 14v12H23z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M23 84h65v8H23z\" fill=\"#F2B640\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"27\" y=\"20\" width=\"31\" height=\"12\" rx=\"3\" fill=\"#FF8DA1\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M35 42v26\" stroke=\"#FFFFFF\" stroke-width=\"3.2\" stroke-linecap=\"round\" opacity=\".7\"/>",
  sweater: "<ellipse cx=\"50\" cy=\"92\" rx=\"32\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M38 17q12-6 24 0q-12 9-24 0z\" fill=\"#A988DB\" stroke=\"#514168\" stroke-width=\"2\"/><path d=\"M36 17L19 25L9 62L21 67L28 46V81C28 84 30 86 33 86H67C70 86 72 84 72 81V46L79 67L91 62L81 25L64 17C60 25 55 27 50 27C45 27 40 25 36 17Z\" fill=\"#CEB2F5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><rect x=\"29.3\" y=\"46\" width=\"41.4\" height=\"12\" fill=\"#FFF7FC\"/><path d=\"M31 54l5-5 5 5 5-5 5 5 5-5 5 5 5-5 4 4\" fill=\"none\" stroke=\"#FF8CC2\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"28\" y=\"77\" width=\"44\" height=\"9\" rx=\"3\" fill=\"#B694EC\" stroke=\"#514168\" stroke-width=\"2.2\"/><path d=\"M9.5 60.5L21.5 65.5L20 70L8 65Z\" fill=\"#B694EC\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M90.5 60.5L78.5 65.5L80 70L92 65Z\" fill=\"#B694EC\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M36 17C40 26 60 26 64 17\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M22 31l-6 19\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".55\"/>",
  lunchbox: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M36 28q0-14 14-14t14 14\" fill=\"none\" stroke=\"#514168\" stroke-width=\"6\"/><rect x=\"14\" y=\"28\" width=\"72\" height=\"60\" rx=\"14\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M14 52h72\" stroke=\"#514168\" stroke-width=\"3.6\"/><rect x=\"42\" y=\"46\" width=\"16\" height=\"14\" rx=\"4\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  thermos: "<ellipse cx=\"50\" cy=\"94\" rx=\"24\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"34\" y=\"10\" width=\"32\" height=\"16\" rx=\"5\" fill=\"#FF8CC2\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"30\" y=\"26\" width=\"40\" height=\"65\" rx=\"10\" fill=\"#8AE0B5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"30\" y=\"49\" width=\"40\" height=\"22\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M38 35v8M38 76v8\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".75\"/>",
  colander: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M6 48h8M86 48h8\" stroke=\"#514168\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M14 44h72c0 28-16 44-36 44S14 72 14 44z\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"34\" cy=\"60\" r=\"3\" fill=\"#514168\"/><circle cx=\"50\" cy=\"60\" r=\"3\" fill=\"#514168\"/><circle cx=\"66\" cy=\"60\" r=\"3\" fill=\"#514168\"/><circle cx=\"42\" cy=\"72\" r=\"3\" fill=\"#514168\"/><circle cx=\"58\" cy=\"72\" r=\"3\" fill=\"#514168\"/>",
  rollingpin: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"8\" y=\"44\" width=\"16\" height=\"16\" rx=\"6\" fill=\"#FF9F9F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"76\" y=\"44\" width=\"16\" height=\"16\" rx=\"6\" fill=\"#FF9F9F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"22\" y=\"34\" width=\"56\" height=\"36\" rx=\"10\" fill=\"#E8B87A\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M32 44h36\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" opacity=\".6\"/>",
  measuringcup: "<ellipse cx=\"50\" cy=\"94\" rx=\"30\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M71 42h9q11 0 11 14t-11 14h-9\" fill=\"none\" stroke=\"#514168\" stroke-width=\"9\" stroke-linecap=\"round\"/><path d=\"M71 42h9q11 0 11 14t-11 14h-9\" fill=\"none\" stroke=\"#7CC4F8\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M22 28l-9 4l9 9v44q0 6 6 6h38q6 0 6-6V28z\" fill=\"#DCF3FF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M24 58h46v26q0 5-5 5H29q-5 0-5-5z\" fill=\"#FFE066\" opacity=\".6\"/><path d=\"M33 44h18M33 56h14M33 68h18\" stroke=\"#FF7EB8\" stroke-width=\"2.8\" stroke-linecap=\"round\"/>",
  cookiecutter: "<ellipse cx=\"50\" cy=\"90\" rx=\"30\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M50 14l11 22l24 4l-17 17l4 24l-22-12l-22 12l4-24l-17-17l24-4z\" fill=\"none\" stroke=\"#514168\" stroke-width=\"10\" stroke-linejoin=\"round\"/><path d=\"M50 14l11 22l24 4l-17 17l4 24l-22-12l-22 12l4-24l-17-17l24-4z\" fill=\"none\" stroke=\"#D9E2EC\" stroke-width=\"5\" stroke-linejoin=\"round\"/><circle cx=\"50\" cy=\"50\" r=\"3\" fill=\"#FFFFFF\" opacity=\".6\"/>",
  muffintin: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"10\" y=\"24\" width=\"80\" height=\"58\" rx=\"10\" fill=\"#C7C1DA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"28\" cy=\"42\" r=\"8\" fill=\"#A59DBF\" stroke=\"#514168\" stroke-width=\"2.6\"/><circle cx=\"50\" cy=\"42\" r=\"8\" fill=\"#A59DBF\" stroke=\"#514168\" stroke-width=\"2.6\"/><circle cx=\"72\" cy=\"42\" r=\"8\" fill=\"#A59DBF\" stroke=\"#514168\" stroke-width=\"2.6\"/><circle cx=\"28\" cy=\"64\" r=\"8\" fill=\"#A59DBF\" stroke=\"#514168\" stroke-width=\"2.6\"/><circle cx=\"50\" cy=\"64\" r=\"8\" fill=\"#A59DBF\" stroke=\"#514168\" stroke-width=\"2.6\"/><circle cx=\"72\" cy=\"64\" r=\"8\" fill=\"#A59DBF\" stroke=\"#514168\" stroke-width=\"2.6\"/>",
  pot: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M8 50h10M82 50h10\" stroke=\"#514168\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M18 44h64v32q0 14-14 14H32q-14 0-14-14z\" fill=\"#FF9F9F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M14 44q36-22 72 0z\" fill=\"#FFB8B8\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"28\" r=\"6\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  pan: "<ellipse cx=\"50\" cy=\"90\" rx=\"34\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M62 56l28-14\" stroke=\"#514168\" stroke-width=\"11\" stroke-linecap=\"round\"/><path d=\"M62 56l28-14\" stroke=\"#D9A066\" stroke-width=\"5.5\" stroke-linecap=\"round\"/><ellipse cx=\"38\" cy=\"58\" rx=\"28\" ry=\"20\" fill=\"#6D5C8A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"38\" cy=\"56\" rx=\"21\" ry=\"13\" fill=\"#8C7CA8\"/><ellipse cx=\"36\" cy=\"56\" rx=\"9\" ry=\"6\" fill=\"#FFFFFF\"/><circle cx=\"36\" cy=\"56\" r=\"4\" fill=\"#FFE066\"/>",
  broom: "<ellipse cx=\"50\" cy=\"94\" rx=\"30\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M50 10v44\" stroke=\"#514168\" stroke-width=\"9\" stroke-linecap=\"round\"/><path d=\"M50 10v44\" stroke=\"#D9A066\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><path d=\"M32 54h36l12 36H20z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"30\" y=\"54\" width=\"40\" height=\"10\" rx=\"3\" fill=\"#FF8CC2\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M34 73v15M44 73v15M56 73v15M66 73v15\" stroke=\"#EAB833\" stroke-width=\"2.6\" stroke-linecap=\"round\"/>",
  clipboard: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"18\" y=\"18\" width=\"64\" height=\"74\" rx=\"8\" fill=\"#D9A066\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"26\" y=\"28\" width=\"48\" height=\"56\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\"/><rect x=\"36\" y=\"10\" width=\"28\" height=\"16\" rx=\"5\" fill=\"#C7C1DA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M34 44h32M34 56h32M34 68h22\" stroke=\"#C7C1DA\" stroke-width=\"3.6\" stroke-linecap=\"round\"/>",
  folder: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M12 28q0-6 6-6h22l8 10h34q6 0 6 6v44q0 6-6 6H18q-6 0-6-6z\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"20\" y=\"34\" width=\"60\" height=\"20\" rx=\"3\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.4\"/><path d=\"M12 44h76v38q0 6-6 6H18q-6 0-6-6z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"36\" y=\"56\" width=\"28\" height=\"12\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.2\"/>",
  paperclip: "<ellipse cx=\"50\" cy=\"94\" rx=\"20\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M62 22v46q0 18-16 18t-16-18V28q0-12 12-12t12 12v36q0 7-5 7t-5-7V34\" fill=\"none\" stroke=\"#514168\" stroke-width=\"11\" stroke-linecap=\"round\"/><path d=\"M62 22v46q0 18-16 18t-16-18V28q0-12 12-12t12 12v36q0 7-5 7t-5-7V34\" fill=\"none\" stroke=\"#7CC4F8\" stroke-width=\"5.2\" stroke-linecap=\"round\"/><path d=\"M36 28v32\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" stroke-linecap=\"round\" opacity=\".8\"/>",
  sticky: "<ellipse cx=\"50\" cy=\"92\" rx=\"32\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M20 20h60v44L64 80H20z\" fill=\"#FFE87C\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"21.5\" y=\"21.5\" width=\"57\" height=\"11\" fill=\"#F7D354\"/><path d=\"M30 45h36M30 55h30M30 65h22\" stroke=\"#C99C2E\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M64 64h16L64 80z\" fill=\"#ECC03E\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"24\" r=\"5\" fill=\"#FF8CC2\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"48.5\" cy=\"22.5\" r=\"1.6\" fill=\"#FFFFFF\" opacity=\".85\"/>",
  paintbrush: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M18 88l42-46 8 8-44 42q-5 3-6-4z\" fill=\"#D9A066\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M56 44l8-8 8 8-8 8z\" fill=\"#C7C1DA\" stroke=\"#514168\" stroke-width=\"2.6\"/><path d=\"M64 36q14-18 22-8q6 14-14 24z\" fill=\"#FF8CB8\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M72 28q4-4 8-2\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-linecap=\"round\"/>",
  paintpalette: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M50 16c24 0 38 16 38 36c0 16-12 22-22 20c-8-2-10 6-4 12c-16 8-48-2-48-34c0-20 14-34 36-34z\" fill=\"#F2D2A9\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"32\" cy=\"40\" r=\"6\" fill=\"#FF9F9F\"/><circle cx=\"48\" cy=\"30\" r=\"6\" fill=\"#FFE58F\"/><circle cx=\"66\" cy=\"36\" r=\"6\" fill=\"#A9D9FA\"/><circle cx=\"70\" cy=\"54\" r=\"6\" fill=\"#A7E8C6\"/><circle cx=\"34\" cy=\"64\" r=\"6\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\"/>",
  calendar: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"14\" y=\"22\" width=\"72\" height=\"68\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"14\" y=\"22\" width=\"72\" height=\"22\" rx=\"8\" fill=\"#FF9F9F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"30\" y=\"12\" width=\"8\" height=\"16\" rx=\"4\" fill=\"#514168\"/><rect x=\"62\" y=\"12\" width=\"8\" height=\"16\" rx=\"4\" fill=\"#514168\"/><circle cx=\"34\" cy=\"60\" r=\"4\" fill=\"#A9D9FA\"/><circle cx=\"50\" cy=\"60\" r=\"4\" fill=\"#FFE58F\"/><circle cx=\"66\" cy=\"60\" r=\"4\" fill=\"#A7E8C6\"/><circle cx=\"34\" cy=\"74\" r=\"4\" fill=\"#F8B9D5\"/><circle cx=\"50\" cy=\"74\" r=\"4\" fill=\"#DCC6F5\"/>",
  compass: "<ellipse cx=\"50\" cy=\"93\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><circle cx=\"50\" cy=\"54\" r=\"34\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"54\" r=\"26\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 32v4M50 72v4M28 54h4M68 54h4\" stroke=\"#514168\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><polygon points=\"50,34 57,54 50,54 43,54\" fill=\"#FF7B8E\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polygon points=\"50,74 57,54 50,54 43,54\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"54\" r=\"3.4\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"1.6\"/>",
  globe: "<ellipse cx=\"50\" cy=\"94\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M26 88h48M50 76v12\" stroke=\"#514168\" stroke-width=\"5.2\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"44\" r=\"27\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M35 32q8-6 14 4t-2 16t-14-4zM59 44q10-2 12 8t-10 8z\" fill=\"#8AE0B5\"/><path d=\"M19 44q31 35 62 0\" fill=\"none\" stroke=\"#514168\" stroke-width=\"3\"/>",
  dollhouse: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M16 42L50 14l34 28z\" fill=\"#FF9F9F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"22\" y=\"42\" width=\"56\" height=\"48\" rx=\"4\" fill=\"#FFF4D6\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M22 66h56M50 42v48\" stroke=\"#514168\" stroke-width=\"3.6\"/><rect x=\"30\" y=\"48\" width=\"12\" height=\"12\" rx=\"2\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"2.4\"/><rect x=\"58\" y=\"48\" width=\"12\" height=\"12\" rx=\"2\" fill=\"#F8B9D5\" stroke=\"#514168\" stroke-width=\"2.4\"/><path d=\"M30 90V74q6-6 12 0v16z\" fill=\"#A7E8C6\" stroke=\"#514168\" stroke-width=\"2.6\"/><rect x=\"58\" y=\"74\" width=\"14\" height=\"10\" rx=\"2\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"2.2\"/>",
  castle: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"14\" y=\"34\" width=\"20\" height=\"56\" rx=\"4\" fill=\"#F2D2A9\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"66\" y=\"34\" width=\"20\" height=\"56\" rx=\"4\" fill=\"#F2D2A9\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"30\" y=\"46\" width=\"40\" height=\"44\" rx=\"2\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M10 34l14-20 14 20zM62 34l14-20 14 20z\" fill=\"#FF8CB8\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M32 46v-8h8v8h6v-8h8v8h6v-8h8v8\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M40 90V72q10-12 20 0v18z\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  plushbunny: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><ellipse cx=\"38\" cy=\"24\" rx=\"7\" ry=\"18\" transform=\"rotate(-10 38 24)\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"62\" cy=\"24\" rx=\"7\" ry=\"18\" transform=\"rotate(10 62 24)\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"38\" cy=\"25\" rx=\"3.2\" ry=\"11\" transform=\"rotate(-10 38 25)\" fill=\"#F8B9D5\"/><ellipse cx=\"62\" cy=\"25\" rx=\"3.2\" ry=\"11\" transform=\"rotate(10 62 25)\" fill=\"#F8B9D5\"/><ellipse cx=\"50\" cy=\"76\" rx=\"20\" ry=\"16\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"48\" r=\"19\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"43\" cy=\"46\" r=\"3\" fill=\"#514168\"/><circle cx=\"57\" cy=\"46\" r=\"3\" fill=\"#514168\"/><ellipse cx=\"50\" cy=\"52\" rx=\"4\" ry=\"2.6\" fill=\"#FF8CB8\"/><ellipse cx=\"36\" cy=\"53\" rx=\"4\" ry=\"2.5\" fill=\"#F8B9D5\" opacity=\".7\"/><ellipse cx=\"64\" cy=\"53\" rx=\"4\" ry=\"2.5\" fill=\"#F8B9D5\" opacity=\".7\"/>",
  plushcat: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M28 42l4-24 18 14zM72 42l-4-24-18 14z\" fill=\"#FFB35C\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"76\" rx=\"20\" ry=\"15\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"50\" r=\"21\" fill=\"#FFB35C\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"42\" cy=\"48\" r=\"3.2\" fill=\"#514168\"/><circle cx=\"58\" cy=\"48\" r=\"3.2\" fill=\"#514168\"/><path d=\"M46 55h8l-4 4z\" fill=\"#FF8CB8\"/><path d=\"M26 52h10M26 57h10M64 52h10M64 57h10\" stroke=\"#514168\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>",
  plushdog: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><ellipse cx=\"26\" cy=\"48\" rx=\"9\" ry=\"18\" transform=\"rotate(14 26 48)\" fill=\"#B87A4A\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"74\" cy=\"48\" rx=\"9\" ry=\"18\" transform=\"rotate(-14 74 48)\" fill=\"#B87A4A\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"76\" rx=\"21\" ry=\"15\" fill=\"#D9A066\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"48\" r=\"21\" fill=\"#D9A066\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"56\" rx=\"11\" ry=\"8\" fill=\"#FFF4D6\"/><circle cx=\"42\" cy=\"44\" r=\"3.2\" fill=\"#514168\"/><circle cx=\"58\" cy=\"44\" r=\"3.2\" fill=\"#514168\"/><ellipse cx=\"50\" cy=\"53\" rx=\"4.5\" ry=\"3.2\" fill=\"#514168\"/>",
  top: "<ellipse cx=\"50\" cy=\"94\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"46\" y=\"14\" width=\"8\" height=\"16\" rx=\"4\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M22 46c0-10 12-18 28-18s28 8 28 18c0 16-22 38-28 44-6-6-28-28-28-44z\" fill=\"#FF9F9F\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M23 48h54c-1 5-4 10-8 14H31c-4-4-7-9-8-14z\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M32 62h36c-3 4-6 8-10 12H42c-4-4-7-8-10-12z\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M31 38c6-4 16-6 26-4\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".75\"/><path d=\"M16 54c-2 6 0 11 4 14M84 54c2 6 0 11-4 14\" fill=\"none\" stroke=\"#A9D9FA\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>",
  kaleidoscope: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><g transform=\"rotate(-24 50 54)\"><rect x=\"14\" y=\"40\" width=\"72\" height=\"28\" rx=\"8\" fill=\"#DCC6F5\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"28\" y=\"40\" width=\"14\" height=\"28\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"3\"/><rect x=\"56\" y=\"40\" width=\"14\" height=\"28\" fill=\"#A7E8C6\" stroke=\"#514168\" stroke-width=\"3\"/><ellipse cx=\"86\" cy=\"54\" rx=\"6\" ry=\"14\" fill=\"#FF8CB8\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"14\" cy=\"54\" rx=\"5\" ry=\"11\" fill=\"#514168\"/></g>",
  jackbox: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M50 42v-8M42 40h16M44 32h12\" fill=\"none\" stroke=\"#514168\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"24\" r=\"11\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M40 16l10-10 10 10z\" fill=\"#FF8CB8\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"46\" cy=\"23\" r=\"2.2\" fill=\"#514168\"/><circle cx=\"54\" cy=\"23\" r=\"2.2\" fill=\"#514168\"/><rect x=\"26\" y=\"48\" width=\"48\" height=\"42\" rx=\"6\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 58l3 6 6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1z\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"2\"/>",
  abacus: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"14\" y=\"20\" width=\"72\" height=\"68\" rx=\"8\" fill=\"#D9A066\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"22\" y=\"28\" width=\"56\" height=\"52\" rx=\"4\" fill=\"#FFF9EF\" stroke=\"#514168\" stroke-width=\"2.6\"/><path d=\"M22 41h56M22 54h56M22 67h56\" stroke=\"#514168\" stroke-width=\"2.8\"/><circle cx=\"34\" cy=\"41\" r=\"5\" fill=\"#FF9F9F\" stroke=\"#514168\" stroke-width=\"2\"/><circle cx=\"46\" cy=\"41\" r=\"5\" fill=\"#FF9F9F\" stroke=\"#514168\" stroke-width=\"2\"/><circle cx=\"58\" cy=\"54\" r=\"5\" fill=\"#A7E8C6\" stroke=\"#514168\" stroke-width=\"2\"/><circle cx=\"70\" cy=\"54\" r=\"5\" fill=\"#A7E8C6\" stroke=\"#514168\" stroke-width=\"2\"/><circle cx=\"34\" cy=\"67\" r=\"5\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"2\"/><circle cx=\"64\" cy=\"67\" r=\"5\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"2\"/>",
  boardgame: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"14\" y=\"20\" width=\"72\" height=\"66\" rx=\"10\" fill=\"#A7E8C6\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"22\" y=\"28\" width=\"56\" height=\"50\" rx=\"5\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\"/><rect x=\"26\" y=\"32\" width=\"16\" height=\"14\" rx=\"2\" fill=\"#FF9F9F\"/><rect x=\"42\" y=\"32\" width=\"16\" height=\"14\" rx=\"2\" fill=\"#FFE58F\"/><rect x=\"58\" y=\"32\" width=\"16\" height=\"14\" rx=\"2\" fill=\"#A9D9FA\"/><rect x=\"26\" y=\"46\" width=\"16\" height=\"14\" rx=\"2\" fill=\"#DCC6F5\"/><rect x=\"58\" y=\"46\" width=\"16\" height=\"14\" rx=\"2\" fill=\"#F8B9D5\"/><rect x=\"26\" y=\"60\" width=\"16\" height=\"14\" rx=\"2\" fill=\"#FFE58F\"/><rect x=\"42\" y=\"60\" width=\"16\" height=\"14\" rx=\"2\" fill=\"#A9D9FA\"/><rect x=\"58\" y=\"60\" width=\"16\" height=\"14\" rx=\"2\" fill=\"#FF9F9F\"/><circle cx=\"50\" cy=\"53\" r=\"6\" fill=\"#FF8CB8\" stroke=\"#514168\" stroke-width=\"2.4\"/>",
  cape: "<ellipse cx=\"50\" cy=\"94\" rx=\"34\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M32 20h36l20 68q-38 9-76 0z\" fill=\"#FF7EB8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M32 22q18 14 36 0\" fill=\"none\" stroke=\"#FFE066\" stroke-width=\"5.5\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"27\" r=\"4.5\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 40l4 8l9 1.2l-6.5 6.2l1.6 8.8l-8.1-4.3l-8.1 4.3l1.6-8.8L37 49.2l9-1.2z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  mask: "<ellipse cx=\"50\" cy=\"82\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M12 46q18-19 38-4q20-15 38 4q0 29-22 25q-12-2-16-13q-4 11-16 13q-22 4-22-25z\" fill=\"#CEB2F5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"34\" cy=\"52\" rx=\"10\" ry=\"7\" fill=\"#FAF8F5\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"66\" cy=\"52\" rx=\"10\" ry=\"7\" fill=\"#FAF8F5\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M22 40q8-5 16-2M78 40q-8-5-16-2\" fill=\"none\" stroke=\"#FFE066\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"48\" r=\"3\" fill=\"#FF8CC2\"/>",
  tiara: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M14 68c0-20 14-14 20-26l16-24 16 24c6 12 20 6 20 26z\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"34\" r=\"6\" fill=\"#FF8CB8\" stroke=\"#514168\" stroke-width=\"2.4\"/><circle cx=\"30\" cy=\"52\" r=\"4.5\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"2\"/><circle cx=\"70\" cy=\"52\" r=\"4.5\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"2\"/>",
  partyhat: "<ellipse cx=\"50\" cy=\"91\" rx=\"30\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M50 18L18 85h64z\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M38 46l24-8M29 66l42-13\" stroke=\"#FFE066\" stroke-width=\"6.5\" stroke-linecap=\"round\"/><circle cx=\"42\" cy=\"75\" r=\"4\" fill=\"#FF8CC2\"/><circle cx=\"64\" cy=\"72\" r=\"3.5\" fill=\"#8AE0B5\"/><circle cx=\"50\" cy=\"18\" r=\"9.5\" fill=\"#FF8CC2\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M46 15q3-3 6-1\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2\" stroke-linecap=\"round\"/>",
  telescope: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M50 58L28 90M50 58l22 32M50 58v30\" stroke=\"#514168\" stroke-width=\"5\" stroke-linecap=\"round\"/><g transform=\"rotate(-24 50 42)\"><rect x=\"14\" y=\"34\" width=\"66\" height=\"18\" rx=\"6\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"66\" y=\"30\" width=\"18\" height=\"26\" rx=\"5\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g>",
  camera: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M34 30l6-10h20l6 10z\" fill=\"#DCC6F5\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"14\" y=\"30\" width=\"72\" height=\"54\" rx=\"12\" fill=\"#F8B9D5\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"57\" r=\"17\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"57\" r=\"10\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"2.6\"/><circle cx=\"28\" cy=\"42\" r=\"4\" fill=\"#FFE58F\"/>",
  guitar: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><g transform=\"rotate(-38 50 54)\"><rect x=\"44\" y=\"8\" width=\"12\" height=\"44\" rx=\"4\" fill=\"#D9A066\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"41\" y=\"4\" width=\"18\" height=\"12\" rx=\"4\" fill=\"#B87A4A\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"68\" rx=\"22\" ry=\"20\" fill=\"#FFB35C\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"50\" rx=\"15\" ry=\"13\" fill=\"#FFB35C\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"58\" r=\"7\" fill=\"#514168\"/><rect x=\"44\" y=\"74\" width=\"12\" height=\"5\" rx=\"2\" fill=\"#514168\"/></g>",
  piano: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"10\" y=\"28\" width=\"80\" height=\"54\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M26 28v54M42 28v54M58 28v54M74 28v54\" stroke=\"#514168\" stroke-width=\"2.8\"/><rect x=\"20\" y=\"28\" width=\"12\" height=\"30\" rx=\"3\" fill=\"#514168\"/><rect x=\"36\" y=\"28\" width=\"12\" height=\"30\" rx=\"3\" fill=\"#514168\"/><rect x=\"68\" y=\"28\" width=\"12\" height=\"30\" rx=\"3\" fill=\"#514168\"/>",
  recorder: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><g transform=\"rotate(-38 50 52)\"><rect x=\"42\" y=\"10\" width=\"16\" height=\"78\" rx=\"7\" fill=\"#FFF4D6\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"40\" y=\"18\" width=\"20\" height=\"7\" rx=\"3\" fill=\"#FF8CB8\" stroke=\"#514168\" stroke-width=\"2.4\"/><circle cx=\"50\" cy=\"40\" r=\"3\" fill=\"#514168\"/><circle cx=\"50\" cy=\"50\" r=\"3\" fill=\"#514168\"/><circle cx=\"50\" cy=\"60\" r=\"3\" fill=\"#514168\"/><circle cx=\"50\" cy=\"70\" r=\"3\" fill=\"#514168\"/></g>",
  harmonica: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"10\" y=\"34\" width=\"80\" height=\"36\" rx=\"10\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"16\" y=\"54\" width=\"68\" height=\"10\" rx=\"4\" fill=\"#514168\"/><path d=\"M26 54v10M36 54v10M46 54v10M56 54v10M66 54v10M76 54v10\" stroke=\"#FFE58F\" stroke-width=\"2.6\"/><path d=\"M20 44h60\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" opacity=\".7\"/>",
  triangle: "<ellipse cx=\"50\" cy=\"94\" rx=\"30\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M40 24c0-10 3-14 6-14s6 4 6 14\" fill=\"none\" stroke=\"#514168\" stroke-width=\"5.2\" stroke-linecap=\"round\"/><path d=\"M40 24c0-10 3-14 6-14s6 4 6 14\" fill=\"none\" stroke=\"#FF8CC2\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M64 62L46 27L17 80h56\" fill=\"none\" stroke=\"#514168\" stroke-width=\"11.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M64 62L46 27L17 80h56\" fill=\"none\" stroke=\"#DCE5F0\" stroke-width=\"6.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M43 32L21 72\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.2\" stroke-linecap=\"round\" opacity=\".9\"/><path d=\"M26 78h38\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" stroke-linecap=\"round\" opacity=\".8\"/><rect x=\"42\" y=\"21\" width=\"8\" height=\"6\" rx=\"2.5\" fill=\"#FF8CC2\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M76 47q5-2 7-8M82 52q7-3 10-12\" fill=\"none\" stroke=\"#FFE066\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><path d=\"M89 21L68 50\" fill=\"none\" stroke=\"#514168\" stroke-width=\"8\" stroke-linecap=\"round\"/><path d=\"M89 21L68 50\" fill=\"none\" stroke=\"#DCE5F0\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><path d=\"M90 19L80 33\" fill=\"none\" stroke=\"#514168\" stroke-width=\"10.5\" stroke-linecap=\"round\"/><path d=\"M90 19L80 33\" fill=\"none\" stroke=\"#FF8CC2\" stroke-width=\"5.4\" stroke-linecap=\"round\"/><path d=\"M64 46l1.5 2.8l3 .9l-3 .9l-1.5 2.8l-1.5-2.8l-3-.9l3-.9z\" fill=\"#FFE066\"/>",
  microphone: "<ellipse cx=\"50\" cy=\"92\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><g transform=\"rotate(38 50 50)\"><path d=\"M50 85v7q0 5 6 5\" fill=\"none\" stroke=\"#514168\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M41.5 46h17l-2.5 36c-.3 3-2.5 4.5-6 4.5s-5.7-1.5-6-4.5z\" fill=\"#6D5C8A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><rect x=\"47\" y=\"56\" width=\"6\" height=\"11\" rx=\"3\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"1.8\"/><rect x=\"38\" y=\"41\" width=\"24\" height=\"7\" rx=\"3.5\" fill=\"#FF8CC2\" stroke=\"#514168\" stroke-width=\"2.2\"/><circle cx=\"50\" cy=\"27\" r=\"17\" fill=\"#D5CFE4\"/><path d=\"M35 21h30M34 33h32M43 12v30M57 12v30\" fill=\"none\" stroke=\"#514168\" stroke-width=\"1.6\" stroke-linecap=\"round\" opacity=\".45\"/><rect x=\"32.5\" y=\"24.5\" width=\"35\" height=\"5\" rx=\"2.5\" fill=\"#F4F1FA\" stroke=\"#514168\" stroke-width=\"2\"/><path d=\"M39 18q4-4 9-4\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.2\" stroke-linecap=\"round\" opacity=\".85\"/><circle cx=\"50\" cy=\"27\" r=\"17\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.6\"/></g>",
  headphones: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M22 56V46a28 28 0 0 1 56 0v10\" fill=\"none\" stroke=\"#514168\" stroke-width=\"11\" stroke-linecap=\"round\"/><path d=\"M22 56V46a28 28 0 0 1 56 0v10\" fill=\"none\" stroke=\"#A9D9FA\" stroke-width=\"5\" stroke-linecap=\"round\"/><rect x=\"14\" y=\"50\" width=\"16\" height=\"32\" rx=\"8\" fill=\"#FF8CB8\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"70\" y=\"50\" width=\"16\" height=\"32\" rx=\"8\" fill=\"#FF8CB8\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  baseball: "<ellipse cx=\"50\" cy=\"90\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><circle cx=\"50\" cy=\"54\" r=\"28\" fill=\"#FFFDF7\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M34 31c10 14 10 32 0 46M66 31c-10 14-10 32 0 46\" fill=\"none\" stroke=\"#FF8C8C\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M37 38l5-2M39 46l5-1M40 54h5M39 62l5 1M37 70l5 2M63 38l-5-2M61 46l-5-1M60 54h-5M61 62l-5 1M63 70l-5 2\" stroke=\"#FF8C8C\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M34 38a19 19 0 0 1 16-9\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" opacity=\".85\"/>",
  baseballbat: "<ellipse cx=\"50\" cy=\"94\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><g transform=\"rotate(-38 50 54)\"><path d=\"M45 11h10l6 56q1 14-11 19q-12-5-11-19z\" fill=\"#F4CFA0\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"44\" y=\"11\" width=\"12\" height=\"23\" rx=\"3\" fill=\"#FF7EB8\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M45 18h10M45 25h10\" stroke=\"#FFFFFF\" stroke-width=\"2\"/><path d=\"M47 46v28\" stroke=\"#FFFFFF\" stroke-width=\"2.6\" stroke-linecap=\"round\" opacity=\".65\"/></g>",
  golfball: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><circle cx=\"50\" cy=\"54\" r=\"33\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"38\" cy=\"40\" r=\"3.4\" fill=\"#D7E0EC\"/><circle cx=\"50\" cy=\"36\" r=\"3.4\" fill=\"#D7E0EC\"/><circle cx=\"62\" cy=\"42\" r=\"3.4\" fill=\"#D7E0EC\"/><circle cx=\"36\" cy=\"54\" r=\"3.4\" fill=\"#D7E0EC\"/><circle cx=\"50\" cy=\"52\" r=\"3.4\" fill=\"#D7E0EC\"/><circle cx=\"64\" cy=\"56\" r=\"3.4\" fill=\"#D7E0EC\"/><circle cx=\"42\" cy=\"68\" r=\"3.4\" fill=\"#D7E0EC\"/><circle cx=\"56\" cy=\"70\" r=\"3.4\" fill=\"#D7E0EC\"/>",
  shuttlecock: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M36 58L22 20h56L64 58z\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 20v38M34 20l8 38M66 20l-8 38\" stroke=\"#C7C1DA\" stroke-width=\"2.4\"/><path d=\"M36 58h28\" stroke=\"#FF8CB8\" stroke-width=\"5\"/><path d=\"M36 62h28v10a14 14 0 0 1-28 0z\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  pingpong: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M42 62L24 84l10 8 18-22z\" fill=\"#D9A066\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"58\" cy=\"44\" rx=\"28\" ry=\"26\" transform=\"rotate(-15 58 44)\" fill=\"#FF9F9F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"24\" cy=\"30\" r=\"10\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  swimring: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><circle cx=\"50\" cy=\"54\" r=\"36\" fill=\"#FF8CB8\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 18v72M14 54h72\" stroke=\"#FFFFFF\" stroke-width=\"10\"/><circle cx=\"50\" cy=\"54\" r=\"36\" fill=\"none\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"54\" r=\"16\" fill=\"#FFF9EF\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  goggles: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M12 52h76\" stroke=\"#514168\" stroke-width=\"6\" stroke-linecap=\"round\"/><rect x=\"16\" y=\"38\" width=\"30\" height=\"28\" rx=\"12\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"54\" y=\"38\" width=\"30\" height=\"28\" rx=\"12\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M46 50h8\" stroke=\"#514168\" stroke-width=\"5\"/><path d=\"M24 44l6 6M62 44l6 6\" stroke=\"#FFFFFF\" stroke-width=\"3.6\" stroke-linecap=\"round\"/>",
  rollerskate: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M28 18h26v30q20 4 24 22H24z\" fill=\"#F8B9D5\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"20\" y=\"70\" width=\"60\" height=\"8\" rx=\"4\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"28\" cy=\"84\" r=\"8\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"48\" cy=\"84\" r=\"8\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"68\" cy=\"84\" r=\"8\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M48 30h8M50 38h8\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-linecap=\"round\"/>",
  helmet: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M14 60a36 36 0 0 1 72 0l-6 14H20z\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M14 62h72\" stroke=\"#FFE58F\" stroke-width=\"7\"/><path d=\"M36 34l-6 16M52 30l-2 18M68 36l4 14\" stroke=\"#514168\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M34 74l12 16 14-16\" fill=\"none\" stroke=\"#514168\" stroke-width=\"3.6\" stroke-linecap=\"round\"/>",
  chalk: "<ellipse cx=\"50\" cy=\"92\" rx=\"30\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><g transform=\"rotate(-14 48 44)\"><rect x=\"14\" y=\"34\" width=\"68\" height=\"17\" rx=\"7\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M22 39h30\" stroke=\"#FFFFFF\" stroke-width=\"2.6\" stroke-linecap=\"round\" opacity=\".7\"/></g><g transform=\"rotate(9 52 64)\"><rect x=\"16\" y=\"54\" width=\"68\" height=\"17\" rx=\"7\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M24 59h30\" stroke=\"#FFFFFF\" stroke-width=\"2.6\" stroke-linecap=\"round\" opacity=\".7\"/></g><ellipse cx=\"82\" cy=\"70\" rx=\"5\" ry=\"7\" fill=\"#DCF3FF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  stamp: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><circle cx=\"50\" cy=\"24\" r=\"14\" fill=\"#FF8CB8\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"42\" y=\"34\" width=\"16\" height=\"22\" rx=\"4\" fill=\"#D9A066\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"20\" y=\"56\" width=\"60\" height=\"22\" rx=\"6\" fill=\"#D9A066\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"22\" y=\"76\" width=\"56\" height=\"10\" rx=\"3\" fill=\"#7b4fd6\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  sticker: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"18\" y=\"16\" width=\"64\" height=\"74\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M38 30l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"2.2\"/><circle cx=\"64\" cy=\"40\" r=\"9\" fill=\"#FF8CB8\" stroke=\"#514168\" stroke-width=\"2.2\"/><rect x=\"28\" y=\"60\" width=\"20\" height=\"16\" rx=\"4\" fill=\"#A7E8C6\" stroke=\"#514168\" stroke-width=\"2.2\"/><path d=\"M64 60l9 16H55z\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"2.2\"/>",
  bead: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M16 54q18 28 34 0t34 0\" fill=\"none\" stroke=\"#514168\" stroke-width=\"3.6\"/><circle cx=\"24\" cy=\"58\" r=\"10\" fill=\"#FF9F9F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"42\" cy=\"64\" r=\"10\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"60\" cy=\"46\" r=\"10\" fill=\"#A7E8C6\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"78\" cy=\"52\" r=\"10\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  googlyeye: "<ellipse cx=\"50\" cy=\"93\" rx=\"30\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><circle cx=\"50\" cy=\"54\" r=\"35\" fill=\"#F3EFF9\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"54\" r=\"29\" fill=\"#FFFFFF\" stroke=\"#C7C1DA\" stroke-width=\"2.2\"/><circle cx=\"57\" cy=\"61\" r=\"15\" fill=\"#514168\"/><circle cx=\"52\" cy=\"55\" r=\"5\" fill=\"#FFFFFF\"/><circle cx=\"62\" cy=\"66\" r=\"2.2\" fill=\"#FFFFFF\" opacity=\".8\"/><path d=\"M30 34q10-10 22-10\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\"/>",
  bubblewrap: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"14\" y=\"20\" width=\"72\" height=\"68\" rx=\"8\" fill=\"#E8F6FF\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"30\" cy=\"36\" r=\"8\" fill=\"#FFFFFF\" stroke=\"#89C4E8\" stroke-width=\"2.6\"/><circle cx=\"50\" cy=\"36\" r=\"8\" fill=\"#FFFFFF\" stroke=\"#89C4E8\" stroke-width=\"2.6\"/><circle cx=\"70\" cy=\"36\" r=\"8\" fill=\"#FFFFFF\" stroke=\"#89C4E8\" stroke-width=\"2.6\"/><circle cx=\"30\" cy=\"54\" r=\"8\" fill=\"#FFFFFF\" stroke=\"#89C4E8\" stroke-width=\"2.6\"/><circle cx=\"50\" cy=\"54\" r=\"8\" fill=\"#FFFFFF\" stroke=\"#89C4E8\" stroke-width=\"2.6\"/><circle cx=\"70\" cy=\"54\" r=\"8\" fill=\"#FFFFFF\" stroke=\"#89C4E8\" stroke-width=\"2.6\"/><circle cx=\"30\" cy=\"72\" r=\"8\" fill=\"#FFFFFF\" stroke=\"#89C4E8\" stroke-width=\"2.6\"/><circle cx=\"50\" cy=\"72\" r=\"8\" fill=\"#FFFFFF\" stroke=\"#89C4E8\" stroke-width=\"2.6\"/><circle cx=\"70\" cy=\"72\" r=\"8\" fill=\"#FFFFFF\" stroke=\"#89C4E8\" stroke-width=\"2.6\"/>",
  pencilcase: "<ellipse cx=\"50\" cy=\"90\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M24 44L30 22L36 44Z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M28 29L30 22L32 29Z\" fill=\"#FAD6BE\" stroke=\"#514168\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M39 44L46 18L53 44Z\" fill=\"#FF8CC2\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M43.5 27L46 18L48.5 27Z\" fill=\"#FAD6BE\" stroke=\"#514168\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M55 44L61 24L67 44Z\" fill=\"#8AE0B5\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M59 31L61 24L63 31Z\" fill=\"#FAD6BE\" stroke=\"#514168\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><rect x=\"12\" y=\"42\" width=\"76\" height=\"42\" rx=\"16\" fill=\"#CEB2F5\" stroke=\"#514168\" stroke-width=\"2.6\"/><path d=\"M13 55h74\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.2\" stroke-dasharray=\"4 3\" stroke-linecap=\"round\"/><rect x=\"66\" y=\"51.5\" width=\"12\" height=\"7\" rx=\"3.5\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\"/><rect x=\"26\" y=\"62\" width=\"38\" height=\"14\" rx=\"7\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\"/><circle cx=\"36\" cy=\"69\" r=\"3\" fill=\"#FF8CC2\"/><circle cx=\"45\" cy=\"69\" r=\"3\" fill=\"#FFE066\"/><circle cx=\"54\" cy=\"69\" r=\"3\" fill=\"#7CC4F8\"/><path d=\"M22 49h24\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".7\"/>",
  calculator: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"20\" y=\"14\" width=\"60\" height=\"76\" rx=\"10\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"28\" y=\"22\" width=\"44\" height=\"18\" rx=\"4\" fill=\"#D8F5E6\" stroke=\"#514168\" stroke-width=\"2.6\"/><rect x=\"32\" y=\"50\" width=\"10\" height=\"8\" rx=\"2\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\"/><rect x=\"46\" y=\"50\" width=\"10\" height=\"8\" rx=\"2\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\"/><rect x=\"60\" y=\"50\" width=\"10\" height=\"8\" rx=\"2\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\"/><rect x=\"32\" y=\"64\" width=\"10\" height=\"8\" rx=\"2\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\"/><rect x=\"46\" y=\"64\" width=\"10\" height=\"8\" rx=\"2\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\"/><rect x=\"60\" y=\"64\" width=\"10\" height=\"8\" rx=\"2\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\"/><rect x=\"32\" y=\"78\" width=\"10\" height=\"8\" rx=\"2\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\"/><rect x=\"46\" y=\"78\" width=\"10\" height=\"8\" rx=\"2\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\"/><rect x=\"60\" y=\"78\" width=\"10\" height=\"8\" rx=\"2\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\"/>",
  hourglass: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"24\" y=\"14\" width=\"52\" height=\"10\" rx=\"4\" fill=\"#D9A066\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"24\" y=\"80\" width=\"52\" height=\"10\" rx=\"4\" fill=\"#D9A066\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M30 24h40L54 52l16 28H30l16-28z\" fill=\"#E8F6FF\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M38 30h24L50 48zM34 80h32L50 62z\" fill=\"#FFE58F\"/>",
  bookmark: "<ellipse cx=\"50\" cy=\"95\" rx=\"20\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M50 14q0-8 10-8\" fill=\"none\" stroke=\"#FF7EB8\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><path d=\"M32 14h36v78L50 75L32 92z\" fill=\"#FF8CC2\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M37 19h26v58l-13-11l-13 11z\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2\" stroke-dasharray=\"3 3\"/><circle cx=\"50\" cy=\"27\" r=\"5\" fill=\"#FAF8F5\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 40l3.5 7l7.5 1l-5.5 5.2l1.3 7.5l-6.8-3.6l-6.8 3.6l1.3-7.5l-5.5-5.2l7.5-1z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  trophy: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M26 24H14q0 24 18 24M74 24h12q0 24-18 24\" fill=\"none\" stroke=\"#514168\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M26 18h48v24q0 22-24 22T26 42z\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"44\" y=\"62\" width=\"12\" height=\"16\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"30\" y=\"76\" width=\"40\" height=\"14\" rx=\"5\" fill=\"#D9A066\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  medal: "<ellipse cx=\"50\" cy=\"94\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M30 12l16 32h8l16-32H56l-6 14l-6-14z\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"64\" r=\"24\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 50l4 8l9 1l-7 6l2 9l-8-5l-8 5l2-9l-7-6l9-1z\" fill=\"#FFB35C\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  teapot: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M26 52L12 42l4-8 16 10\" fill=\"#F8B9D5\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M72 48h8q10 0 10 12t-10 12h-8\" fill=\"none\" stroke=\"#514168\" stroke-width=\"8\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"62\" rx=\"28\" ry=\"24\" fill=\"#F8B9D5\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M32 42q18-16 36 0z\" fill=\"#FF8CB8\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"30\" r=\"6\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  waterbottle: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"40\" y=\"10\" width=\"20\" height=\"12\" rx=\"4\" fill=\"#FF8CB8\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"32\" y=\"22\" width=\"36\" height=\"68\" rx=\"12\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"32\" y=\"46\" width=\"36\" height=\"16\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"3\"/><path d=\"M40 32v8M40 68v12\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" opacity=\".75\"/>",
  juicebox: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M56 30l8-16 12-4\" fill=\"none\" stroke=\"#FF8CB8\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"28\" y=\"30\" width=\"44\" height=\"58\" rx=\"6\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"28\" y=\"30\" width=\"44\" height=\"12\" rx=\"4\" fill=\"#FFB35C\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"62\" r=\"12\" fill=\"#FF9F9F\" stroke=\"#514168\" stroke-width=\"2.6\"/>",
  ladle: "<ellipse cx=\"50\" cy=\"94\" rx=\"26\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M22 18l38 42\" stroke=\"#514168\" stroke-width=\"10.5\" stroke-linecap=\"round\"/><path d=\"M22 18l38 42\" stroke=\"#D9E2EC\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M42 64a22 20 0 0 0 44 0z\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"64\" cy=\"64\" rx=\"22\" ry=\"6\" fill=\"#DCF3FF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  tongs: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M28 84L44 20q6-12 12 0l16 64\" fill=\"none\" stroke=\"#514168\" stroke-width=\"10\" stroke-linecap=\"round\"/><path d=\"M28 84L44 20q6-12 12 0l16 64\" fill=\"none\" stroke=\"#C7C1DA\" stroke-width=\"4.5\" stroke-linecap=\"round\"/><ellipse cx=\"26\" cy=\"82\" rx=\"9\" ry=\"5\" fill=\"#FF9F9F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"74\" cy=\"82\" rx=\"9\" ry=\"5\" fill=\"#FF9F9F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  ovenmitt: "<ellipse cx=\"50\" cy=\"94\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M27 88V42q0-24 22-24t22 24v10l12-6q10-4 10 8q0 12-16 20l-6 14z\" fill=\"#FF8DA1\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"26\" y=\"75\" width=\"46\" height=\"12\" rx=\"4\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M37 36l24 24M61 36L37 60\" stroke=\"#FFFFFF\" stroke-width=\"2.4\" opacity=\".65\"/>",
  dustpan: "<ellipse cx=\"50\" cy=\"92\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M50 13v28\" stroke=\"#514168\" stroke-width=\"11\" stroke-linecap=\"round\"/><path d=\"M50 13v28\" stroke=\"#8AE0B5\" stroke-width=\"5.4\" stroke-linecap=\"round\"/><path d=\"M20 42h60l10 44H10z\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M12 81h76\" stroke=\"#FF8CC2\" stroke-width=\"5.5\" stroke-linecap=\"round\"/>",
  spraybottle: "<ellipse cx=\"48\" cy=\"92\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><circle cx=\"79\" cy=\"23\" r=\"2.2\" fill=\"#7CC4F8\"/><circle cx=\"86\" cy=\"20\" r=\"1.8\" fill=\"#7CC4F8\"/><circle cx=\"84\" cy=\"29\" r=\"2\" fill=\"#7CC4F8\"/><path d=\"M38 40V46C27 50 22 60 22 72V82C22 86 25 89 29 89H57C61 89 64 86 64 82V72C64 60 59 50 48 46V40Z\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><path d=\"M29 60C27 65 27 72 28 79\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.6\" stroke-linecap=\"round\" opacity=\".75\"/><rect x=\"31\" y=\"61\" width=\"24\" height=\"19\" rx=\"5\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\"/><path d=\"M43 65c3.5 4 5 6.5 5 8.5a5 5 0 0 1-10 0c0-2 1.5-4.5 5-8.5z\" fill=\"#7CC4F8\"/><rect x=\"35\" y=\"34\" width=\"16\" height=\"8\" rx=\"3\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.2\"/><path d=\"M54 31C58 34 62 40 60 46\" fill=\"none\" stroke=\"#514168\" stroke-width=\"5.2\" stroke-linecap=\"round\"/><path d=\"M54 31C58 34 62 40 60 46\" fill=\"none\" stroke=\"#FF9FC9\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M27 34V26C27 19 32 16 40 16H55C60 16 64 19 66 23L69 27V32H54C50 32 48 34 48 34Z\" fill=\"#8AE0B5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><rect x=\"66\" y=\"21\" width=\"7\" height=\"10\" rx=\"2.5\" fill=\"#FF8CC2\" stroke=\"#514168\" stroke-width=\"2\"/>",
  cookie: "<ellipse cx=\"50\" cy=\"93\" rx=\"30\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><circle cx=\"50\" cy=\"54\" r=\"34\" fill=\"#E8B87A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"38\" cy=\"40\" r=\"5\" fill=\"#6D4837\"/><circle cx=\"62\" cy=\"44\" r=\"4.5\" fill=\"#6D4837\"/><circle cx=\"48\" cy=\"58\" r=\"5.5\" fill=\"#6D4837\"/><circle cx=\"34\" cy=\"65\" r=\"4.2\" fill=\"#6D4837\"/><circle cx=\"64\" cy=\"67\" r=\"5\" fill=\"#6D4837\"/><path d=\"M26 36q10-12 24-12\" fill=\"none\" stroke=\"#F8D8AC\" stroke-width=\"3.4\" stroke-linecap=\"round\" opacity=\".8\"/>",
  cupcake: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M28 54h44l-6 34H34z\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M38 54l2 34M50 54v34M62 54l-2 34\" stroke=\"#7FB7EE\" stroke-width=\"3\"/><path d=\"M22 54q0-24 28-24t28 24z\" fill=\"#F8B9D5\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"24\" r=\"8\" fill=\"#FF7A7A\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  donut: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><circle cx=\"50\" cy=\"54\" r=\"35\" fill=\"#E8B87E\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M18 52q0-32 32-32t32 32q-6 10-14 0q-8 10-18 0q-8 10-18 0q-8 8-14 0z\" fill=\"#F8B9D5\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"54\" r=\"12\" fill=\"#FFF9EF\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M32 34l6 4M60 32l4 6M46 28h6\" stroke=\"#FFE58F\" stroke-width=\"4\" stroke-linecap=\"round\"/>",
  carrot: "<ellipse cx=\"50\" cy=\"94\" rx=\"32\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M59 29l-8-15M59 29l12-13M59 29l16 0\" stroke=\"#7DE0B8\" stroke-width=\"6.5\" stroke-linecap=\"round\"/><path d=\"M62 31L22 86q-6 6 2 0q10-8 48-38q14-14-10-17z\" fill=\"#FFB35C\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M48 48l7 7M37 62l5 5M56 38l4 4\" stroke=\"#E07C2E\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>",
  strawberry: "<ellipse cx=\"50\" cy=\"92\" rx=\"26\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M50 26C50 18 53 13 58 12\" fill=\"none\" stroke=\"#514168\" stroke-width=\"5.2\" stroke-linecap=\"round\"/><path d=\"M50 26C50 18 53 13 58 12\" fill=\"none\" stroke=\"#6CC46A\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M50 28C70 28 80 38 77 56C74 74 61 86 50 88C39 86 26 74 23 56C20 38 30 28 50 28Z\" fill=\"#FF7B8E\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><path d=\"M32 45C30 53 32 62 36 68\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" opacity=\".65\"/><ellipse cx=\"38\" cy=\"49\" rx=\"2\" ry=\"3\" fill=\"#FFE066\"/><ellipse cx=\"50\" cy=\"50\" rx=\"2\" ry=\"3\" fill=\"#FFE066\"/><ellipse cx=\"62\" cy=\"49\" rx=\"2\" ry=\"3\" fill=\"#FFE066\"/><ellipse cx=\"43\" cy=\"61\" rx=\"2\" ry=\"3\" fill=\"#FFE066\"/><ellipse cx=\"57\" cy=\"61\" rx=\"2\" ry=\"3\" fill=\"#FFE066\"/><ellipse cx=\"50\" cy=\"73\" rx=\"2\" ry=\"3\" fill=\"#FFE066\"/><path d=\"M50 32C46 40 39 40 37 36C31 39 26 35 28 29C35 25 43 24 50 27C57 24 65 25 72 29C74 35 69 39 63 36C61 40 54 40 50 32Z\" fill=\"#7DE0B8\" stroke=\"#514168\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M50 24C46 28 45 34 50 39C55 34 54 28 50 24Z\" fill=\"#8AE0B5\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\"/>",
  watermelon: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M12 44a38 38 0 0 0 76 0z\" fill=\"#A7E8C6\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M20 44a30 30 0 0 0 60 0z\" fill=\"#FF8CA0\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"38\" cy=\"54\" r=\"2.8\" fill=\"#514168\"/><circle cx=\"50\" cy=\"60\" r=\"2.8\" fill=\"#514168\"/><circle cx=\"62\" cy=\"54\" r=\"2.8\" fill=\"#514168\"/>",
  pajamas: "<ellipse cx=\"50\" cy=\"94\" rx=\"34\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M26 22h48l16 20l-12 10l-10-10v48H54V66h-8v24H32V42L22 52L10 42z\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"40\" cy=\"36\" r=\"3.4\" fill=\"#FFE066\"/><circle cx=\"60\" cy=\"46\" r=\"3.4\" fill=\"#FFE066\"/><circle cx=\"40\" cy=\"76\" r=\"3.4\" fill=\"#FFE066\"/><circle cx=\"62\" cy=\"74\" r=\"3.4\" fill=\"#FFE066\"/>",
  raincoat: "<ellipse cx=\"50\" cy=\"94\" rx=\"34\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M35 22q15-16 30 0l24 22l-14 10l-10-10v44H35V44L25 54L11 44z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 28v60\" stroke=\"#514168\" stroke-width=\"2.4\"/><circle cx=\"44\" cy=\"46\" r=\"3\" fill=\"#514168\"/><circle cx=\"44\" cy=\"62\" r=\"3\" fill=\"#514168\"/><rect x=\"54\" y=\"62\" width=\"10\" height=\"12\" rx=\"3\" fill=\"#FFF3B0\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  beanie: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><circle cx=\"50\" cy=\"22\" r=\"9\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M20 66V54a30 30 0 0 1 60 0v12z\" fill=\"#FF8CB8\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"14\" y=\"64\" width=\"72\" height=\"18\" rx=\"9\" fill=\"#DCC6F5\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M28 66v14M44 66v14M58 66v14M72 66v14\" stroke=\"#514168\" stroke-width=\"2.4\" opacity=\".45\"/>",
  shorts: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M20 24h60v58H56L50 56l-6 26H20z\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"20\" y=\"24\" width=\"60\" height=\"12\" rx=\"4\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M44 36l6 10 6-10M28 46q6 8 10 0M62 46q6 8 10 0\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M22 72h18M60 72h18\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-dasharray=\"4 4\" opacity=\".8\"/>",
  bracelet: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><circle cx=\"50\" cy=\"54\" r=\"28\" fill=\"none\" stroke=\"#514168\" stroke-width=\"3.4\"/><circle cx=\"50\" cy=\"26\" r=\"8\" fill=\"#FF9F9F\" stroke=\"#514168\" stroke-width=\"2.6\"/><circle cx=\"70\" cy=\"34\" r=\"8\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"2.6\"/><circle cx=\"78\" cy=\"54\" r=\"8\" fill=\"#A7E8C6\" stroke=\"#514168\" stroke-width=\"2.6\"/><circle cx=\"70\" cy=\"74\" r=\"8\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"2.6\"/><circle cx=\"50\" cy=\"82\" r=\"8\" fill=\"#DCC6F5\" stroke=\"#514168\" stroke-width=\"2.6\"/><circle cx=\"30\" cy=\"74\" r=\"8\" fill=\"#F8B9D5\" stroke=\"#514168\" stroke-width=\"2.6\"/><circle cx=\"22\" cy=\"54\" r=\"8\" fill=\"#FFB35C\" stroke=\"#514168\" stroke-width=\"2.6\"/><circle cx=\"30\" cy=\"34\" r=\"8\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"2.6\"/>",
  mirror: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"44\" y=\"62\" width=\"12\" height=\"28\" rx=\"6\" fill=\"#FF8CB8\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"38\" rx=\"22\" ry=\"26\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"38\" rx=\"15\" ry=\"19\" fill=\"#D7EEFC\" stroke=\"#514168\" stroke-width=\"2.4\"/><path d=\"M40 30l8-8M42 42l14-14\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\"/>",
  bandaid: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><g transform=\"rotate(-38 50 54)\"><rect x=\"12\" y=\"38\" width=\"76\" height=\"32\" rx=\"14\" fill=\"#F2D2A9\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"38\" y=\"38\" width=\"24\" height=\"32\" fill=\"#FFF4D6\" stroke=\"#514168\" stroke-width=\"2.6\"/><circle cx=\"24\" cy=\"48\" r=\"2.2\" fill=\"#B87A4A\"/><circle cx=\"24\" cy=\"60\" r=\"2.2\" fill=\"#B87A4A\"/><circle cx=\"76\" cy=\"48\" r=\"2.2\" fill=\"#B87A4A\"/><circle cx=\"76\" cy=\"60\" r=\"2.2\" fill=\"#B87A4A\"/></g>",
  lamp: "<ellipse cx=\"50\" cy=\"94\" rx=\"30\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M30 88h40M50 54v34\" stroke=\"#514168\" stroke-width=\"5.2\" stroke-linecap=\"round\"/><path d=\"M29 18h42l12 36H17z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"86\" rx=\"18\" ry=\"6\" fill=\"#FF8CC2\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M35 28l-6 18\" stroke=\"#FFFFFF\" stroke-width=\"3.2\" stroke-linecap=\"round\" opacity=\".7\"/>",
  pictureframe: "<ellipse cx=\"50\" cy=\"92\" rx=\"34\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"16\" y=\"20\" width=\"68\" height=\"62\" rx=\"8\" fill=\"#D9A066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"24\" y=\"28\" width=\"52\" height=\"46\" rx=\"3\" fill=\"#FFFDF7\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"28\" y=\"32\" width=\"44\" height=\"38\" fill=\"#D6EEFF\"/><circle cx=\"60\" cy=\"43\" r=\"6\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"1.5\"/><path d=\"M28 60l14-14 11 11 8-7 11 10v10H28z\" fill=\"#A7E8C6\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M28 64h44v6H28z\" fill=\"#7CD3A5\" opacity=\".6\"/><path d=\"M20 26h14\" stroke=\"#F2D2A9\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".7\"/>",
  plant: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M50 54C30 48 24 26 42 20c8 12 8 24 8 34z\" fill=\"#A7E8C6\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 54c20-6 26-28 8-34c-8 12-8 24-8 34z\" fill=\"#7ED4A8\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"26\" y=\"54\" width=\"48\" height=\"10\" rx=\"4\" fill=\"#FFB35C\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M30 64h40l-6 26H36z\" fill=\"#FF9F9F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  controller: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M28 34h44q20 0 20 26q0 22-14 22q-10 0-16-14H38q-6 14-16 14Q8 82 8 60q0-26 20-26z\" fill=\"#DCC6F5\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M24 52h16M32 44v16\" stroke=\"#514168\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"64\" cy=\"50\" r=\"4.5\" fill=\"#FF8CB8\"/><circle cx=\"74\" cy=\"56\" r=\"4.5\" fill=\"#A7E8C6\"/><circle cx=\"64\" cy=\"62\" r=\"4.5\" fill=\"#FFE58F\"/>",
  map: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M12 24l24-8 28 8 24-8v58l-24 8-28-8-24 8z\" fill=\"#FFF4D6\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M36 16v58M64 24v58\" stroke=\"#D9A066\" stroke-width=\"2.6\"/><path d=\"M24 62q18-26 42-10\" fill=\"none\" stroke=\"#FF8CB8\" stroke-width=\"4\" stroke-dasharray=\"5 5\" stroke-linecap=\"round\"/><path d=\"M62 42l12 12M74 42L62 54\" stroke=\"#514168\" stroke-width=\"4.5\" stroke-linecap=\"round\"/>",
  acorn: "<ellipse cx=\"50\" cy=\"92\" rx=\"22\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M52 24C57 12 72 10 80 15C77 25 68 30 55 28Z\" fill=\"#8AE0B5\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M50 25C50 17 53 12 58 11\" fill=\"none\" stroke=\"#514168\" stroke-width=\"5.2\" stroke-linecap=\"round\"/><path d=\"M26 42C24 62 33 78 50 86C67 78 76 62 74 42Z\" fill=\"#E3A864\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><path d=\"M35 51C34 59 37 68 42 73\" fill=\"none\" stroke=\"#FFF1D6\" stroke-width=\"4\" stroke-linecap=\"round\" opacity=\".8\"/><path d=\"M21 43C21 26 34 21 50 21C66 21 79 26 79 43Q65 48 50 44Q35 48 21 43Z\" fill=\"#9E6A42\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><path d=\"M34 27L45 43M49 23L62 43M63 27L72 41M45 24L33 42M61 25L47 43\" fill=\"none\" stroke=\"#6E4427\" stroke-width=\"1.8\" stroke-linecap=\"round\" opacity=\".55\"/><path d=\"M21 43C21 26 34 21 50 21C66 21 79 26 79 43Q65 48 50 44Q35 48 21 43Z\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/>",
  pinecone: "<ellipse cx=\"50\" cy=\"94\" rx=\"24\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M50 14q24 14 24 44q0 28-24 32q-24-4-24-32q0-30 24-44z\" fill=\"#B87A4A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M34 36q16 14 32 0M28 52q22 18 44 0M32 70q18 14 36 0\" fill=\"none\" stroke=\"#7A4926\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><path d=\"M40 28q8-8 16-4\" fill=\"none\" stroke=\"#D9A066\" stroke-width=\"2.6\" stroke-linecap=\"round\"/>",
  jenga: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"26\" y=\"76\" width=\"48\" height=\"12\" rx=\"3\" fill=\"#F2D2A9\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"30\" y=\"64\" width=\"13\" height=\"12\" rx=\"2\" fill=\"#E8B87E\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"43\" y=\"64\" width=\"14\" height=\"12\" rx=\"2\" fill=\"#E8B87E\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"57\" y=\"64\" width=\"13\" height=\"12\" rx=\"2\" fill=\"#E8B87E\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"26\" y=\"52\" width=\"48\" height=\"12\" rx=\"3\" fill=\"#F2D2A9\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"34\" y=\"40\" width=\"48\" height=\"12\" rx=\"3\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"30\" y=\"28\" width=\"13\" height=\"12\" rx=\"2\" fill=\"#E8B87E\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"43\" y=\"28\" width=\"14\" height=\"12\" rx=\"2\" fill=\"#E8B87E\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"57\" y=\"28\" width=\"13\" height=\"12\" rx=\"2\" fill=\"#E8B87E\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"26\" y=\"16\" width=\"48\" height=\"12\" rx=\"3\" fill=\"#F2D2A9\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  tangram: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><polygon points=\"16,20 84,20 50,54\" fill=\"#FF9F9F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polygon points=\"16,20 50,54 16,88\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polygon points=\"16,88 33,71 50,88\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polygon points=\"33,71 50,54 67,71 50,88\" fill=\"#A7E8C6\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polygon points=\"50,54 67,37 84,54 67,71\" fill=\"#DCC6F5\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polygon points=\"84,20 84,54 67,37\" fill=\"#FFB35C\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polygon points=\"84,54 84,88 50,88\" fill=\"#F8B9D5\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  microscope: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"24\" y=\"78\" width=\"52\" height=\"12\" rx=\"5\" fill=\"#514168\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M62 78c18-10 18-42-2-48\" fill=\"none\" stroke=\"#514168\" stroke-width=\"10\" stroke-linecap=\"round\"/><path d=\"M62 78c18-10 18-42-2-48\" fill=\"none\" stroke=\"#C7C1DA\" stroke-width=\"4.5\" stroke-linecap=\"round\"/><rect x=\"30\" y=\"60\" width=\"32\" height=\"7\" rx=\"3\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><g transform=\"rotate(25 46 38)\"><rect x=\"38\" y=\"14\" width=\"16\" height=\"40\" rx=\"5\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g>",
  gears: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><circle cx=\"38\" cy=\"60\" r=\"20\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"38\" cy=\"60\" r=\"7\" fill=\"#FFF9EF\" stroke=\"#514168\" stroke-width=\"3\"/><circle cx=\"68\" cy=\"36\" r=\"15\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"68\" cy=\"36\" r=\"5.5\" fill=\"#FFF9EF\" stroke=\"#514168\" stroke-width=\"2.6\"/><path d=\"M38 35v8M38 77v8M13 60h8M55 60h8M20 42l6 6M50 72l6 6M56 42l-6 6M26 72l-6 6\" stroke=\"#514168\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M68 17v6M68 49v6M49 36h6M81 36h6\" stroke=\"#514168\" stroke-width=\"4\" stroke-linecap=\"round\"/>",
  tangle: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M22 64c0-26 24-26 24 0s24 26 24 0s-14-36-32-24S18 76 40 78s38-18 38-36\" fill=\"none\" stroke=\"#514168\" stroke-width=\"16\" stroke-linecap=\"round\"/><path d=\"M22 64c0-26 24-26 24 0\" fill=\"none\" stroke=\"#FF8CB8\" stroke-width=\"9\" stroke-linecap=\"round\"/><path d=\"M46 64c0 26 24 26 24 0\" fill=\"none\" stroke=\"#A9D9FA\" stroke-width=\"9\" stroke-linecap=\"round\"/><path d=\"M70 64c0-18-14-36-32-24\" fill=\"none\" stroke=\"#FFE58F\" stroke-width=\"9\" stroke-linecap=\"round\"/><path d=\"M38 40C20 52 18 76 40 78\" fill=\"none\" stroke=\"#A7E8C6\" stroke-width=\"9\" stroke-linecap=\"round\"/>",
  infinitycube: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"18\" y=\"24\" width=\"28\" height=\"28\" rx=\"6\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"54\" y=\"24\" width=\"28\" height=\"28\" rx=\"6\" fill=\"#FF8CB8\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"18\" y=\"58\" width=\"28\" height=\"28\" rx=\"6\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"54\" y=\"58\" width=\"28\" height=\"28\" rx=\"6\" fill=\"#A7E8C6\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M46 38h8M46 72h8M32 52v6M68 52v6\" stroke=\"#514168\" stroke-width=\"5\" stroke-linecap=\"round\"/>",
  squishy: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M20 72c-4-26 10-46 30-46s34 20 30 46c-4 14-14 16-30 16S24 86 20 72z\" fill=\"#F8B9D5\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"40\" cy=\"54\" r=\"3.4\" fill=\"#514168\"/><circle cx=\"60\" cy=\"54\" r=\"3.4\" fill=\"#514168\"/><path d=\"M44 62q6 6 12 0\" fill=\"none\" stroke=\"#514168\" stroke-width=\"3\" stroke-linecap=\"round\"/><ellipse cx=\"32\" cy=\"60\" rx=\"5\" ry=\"3\" fill=\"#FF8CB8\" opacity=\".6\"/><ellipse cx=\"68\" cy=\"60\" rx=\"5\" ry=\"3\" fill=\"#FF8CB8\" opacity=\".6\"/>",
  hopperball: "<ellipse cx=\"50\" cy=\"94\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M38 30c-4-12 24-12 20 0\" fill=\"none\" stroke=\"#514168\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M38 30c-4-12 24-12 20 0\" fill=\"none\" stroke=\"#FF8CB8\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"60\" r=\"29\" fill=\"#FF9F9F\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"42\" cy=\"56\" r=\"2.4\" fill=\"#514168\"/><circle cx=\"58\" cy=\"56\" r=\"2.4\" fill=\"#514168\"/><path d=\"M44 66c3 4 9 4 12 0\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><ellipse cx=\"36\" cy=\"62\" rx=\"4\" ry=\"2.2\" fill=\"#FF7C7C\" opacity=\".6\"/><ellipse cx=\"64\" cy=\"62\" rx=\"4\" ry=\"2.2\" fill=\"#FF7C7C\" opacity=\".6\"/><path d=\"M33 44a20 20 0 0 1 18-9\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.5\" stroke-linecap=\"round\" opacity=\".7\"/>",
  pogostick: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"30\" y=\"14\" width=\"40\" height=\"8\" rx=\"4\" fill=\"#FF8CB8\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"45\" y=\"22\" width=\"10\" height=\"60\" rx=\"4\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"30\" y=\"64\" width=\"40\" height=\"8\" rx=\"4\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M44 74h12M44 79h12M44 84h12M46 89h8\" stroke=\"#514168\" stroke-width=\"4\" stroke-linecap=\"round\"/>",
  boomerang: "<ellipse cx=\"50\" cy=\"92\" rx=\"34\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M23 20c6 28 24 46 57 52c8 2 11 11 3 15c-39-4-63-29-73-62c-2-9 11-13 13-5z\" fill=\"#FFB35C\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M21 36l12-6M36 55l12-8M56 71l10-10\" stroke=\"#FFE066\" stroke-width=\"4.5\" stroke-linecap=\"round\"/><circle cx=\"75\" cy=\"78\" r=\"2.8\" fill=\"#FFFFFF\"/>",
  paperbag: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M22 24l6-6 8 6 8-6 8 6 8-6 8 6 6-6v68H22z\" fill=\"#E8B87E\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M62 24l6-6 6 6v68H62z\" fill=\"#D9A066\"/><path d=\"M22 24l6-6 8 6 8-6 8 6 8-6 8 6 6-6v68H22z\" fill=\"none\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M22 42h52M34 58h24\" stroke=\"#B87A4A\" stroke-width=\"2.8\" stroke-linecap=\"round\" opacity=\".65\"/><path d=\"M36 42c0-10 28-10 28 0\" fill=\"none\" stroke=\"#B87A4A\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".4\"/>",
  shoebox: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"14\" y=\"42\" width=\"72\" height=\"44\" rx=\"5\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"10\" y=\"30\" width=\"80\" height=\"16\" rx=\"4\" fill=\"#7FB7EE\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"36\" y=\"54\" width=\"28\" height=\"14\" rx=\"3\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\"/>",
  easel: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M50 12L24 90M50 12l26 78M50 12v72\" stroke=\"#D9A066\" stroke-width=\"7\" stroke-linecap=\"round\"/><rect x=\"20\" y=\"24\" width=\"60\" height=\"44\" rx=\"5\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"40\" cy=\"42\" r=\"9\" fill=\"#FF9F9F\"/><path d=\"M26 62l18-16 14 10 12-8 4 14z\" fill=\"#A7E8C6\"/><rect x=\"14\" y=\"66\" width=\"72\" height=\"7\" rx=\"3\" fill=\"#B87A4A\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  chalkboard: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"12\" y=\"20\" width=\"76\" height=\"58\" rx=\"8\" fill=\"#D9A066\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"20\" y=\"28\" width=\"60\" height=\"42\" rx=\"4\" fill=\"#3D5A4C\" stroke=\"#514168\" stroke-width=\"2.6\"/><path d=\"M30 42h24M30 54h34\" stroke=\"#FFFFFF\" stroke-width=\"3.5\" stroke-linecap=\"round\" opacity=\".85\"/><rect x=\"52\" y=\"70\" width=\"16\" height=\"6\" rx=\"2\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"2\"/>",
  whiteboard: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"12\" y=\"20\" width=\"76\" height=\"58\" rx=\"8\" fill=\"#C7C1DA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"20\" y=\"28\" width=\"60\" height=\"42\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\"/><path d=\"M30 42q10-8 20 0t20 0\" fill=\"none\" stroke=\"#FF8CB8\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><path d=\"M32 56h26\" stroke=\"#A9D9FA\" stroke-width=\"4\" stroke-linecap=\"round\"/><rect x=\"28\" y=\"70\" width=\"18\" height=\"6\" rx=\"2\" fill=\"#7FB7EE\" stroke=\"#514168\" stroke-width=\"2\"/>",
  bowtie: "<ellipse cx=\"50\" cy=\"82\" rx=\"30\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M48 54L14 30v48zM52 54l34-24v48z\" fill=\"#FF8CC2\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"39\" y=\"41\" width=\"22\" height=\"26\" rx=\"7\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"26\" cy=\"46\" r=\"3.5\" fill=\"#FFFFFF\" opacity=\".6\"/><circle cx=\"74\" cy=\"60\" r=\"3.5\" fill=\"#FFFFFF\" opacity=\".6\"/>",
  piratehat: "<ellipse cx=\"50\" cy=\"86\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M12 68c15-38 61-38 76 0c-14 14-62 14-76 0z\" fill=\"#514168\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M18 65c18-26 46-26 64 0\" fill=\"none\" stroke=\"#FFE066\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M50 38l3.6 7l7.6 1l-5.5 5.2l1.3 7.5l-7-3.6l-7 3.6l1.3-7.5l-5.5-5.2l7.6-1z\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  fork: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><g transform=\"rotate(28 50 50)\"><path d=\"M44 46v42q0 6 6 6t6-6V46\" fill=\"#C7C1DA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M34 12v24q0 12 16 12t16-12V12\" fill=\"none\" stroke=\"#514168\" stroke-width=\"11\" stroke-linecap=\"round\"/><path d=\"M34 12v24q0 12 16 12t16-12V12\" fill=\"none\" stroke=\"#C7C1DA\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M44 12v24M56 12v24\" stroke=\"#514168\" stroke-width=\"4\" stroke-linecap=\"round\"/></g>",
  toaster: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"24\" y=\"18\" width=\"22\" height=\"18\" rx=\"6\" fill=\"#F2D2A9\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"54\" y=\"18\" width=\"22\" height=\"18\" rx=\"6\" fill=\"#F2D2A9\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"14\" y=\"34\" width=\"72\" height=\"52\" rx=\"14\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"74\" y=\"50\" width=\"16\" height=\"8\" rx=\"4\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M24 72h40\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" opacity=\".65\"/>",
  microwave: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"10\" y=\"24\" width=\"80\" height=\"58\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"18\" y=\"34\" width=\"46\" height=\"38\" rx=\"5\" fill=\"#D7EEFC\" stroke=\"#514168\" stroke-width=\"3\"/><circle cx=\"76\" cy=\"42\" r=\"5\" fill=\"#FF8CB8\" stroke=\"#514168\" stroke-width=\"2.2\"/><circle cx=\"76\" cy=\"58\" r=\"5\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"2.2\"/><path d=\"M30 56h22\" stroke=\"#514168\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".35\"/>",
  dishsoap: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"40\" y=\"12\" width=\"20\" height=\"10\" rx=\"4\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M44 22h12l16 20v44q0 6-6 6H34q-6 0-6-6V42z\" fill=\"#A7E8C6\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"60\" r=\"12\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.4\"/><circle cx=\"28\" cy=\"24\" r=\"6\" fill=\"#D7EEFC\" stroke=\"#89C4E8\" stroke-width=\"2\"/><circle cx=\"70\" cy=\"20\" r=\"4.5\" fill=\"#D7EEFC\" stroke=\"#89C4E8\" stroke-width=\"2\"/>",
  teacup: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><ellipse cx=\"50\" cy=\"78\" rx=\"36\" ry=\"9\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M72 44h6q10 0 10 10t-10 10h-6\" fill=\"none\" stroke=\"#514168\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M26 38h48v18q0 20-24 20T26 56z\" fill=\"#F8B9D5\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M40 24q4-6 0-12M58 24q4-6 0-12\" fill=\"none\" stroke=\"#C7C1DA\" stroke-width=\"3.4\" stroke-linecap=\"round\"/>",
  saltshaker: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M34 26q16-16 32 0z\" fill=\"#C7C1DA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M32 28h36l8 56q0 6-6 6H30q-6 0-6-6z\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M30 62h40v22H30z\" fill=\"#E8F6FF\"/><circle cx=\"44\" cy=\"21\" r=\"2\" fill=\"#514168\"/><circle cx=\"50\" cy=\"19\" r=\"2\" fill=\"#514168\"/><circle cx=\"56\" cy=\"21\" r=\"2\" fill=\"#514168\"/>",
  eggcup: "<ellipse cx=\"50\" cy=\"94\" rx=\"24\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><ellipse cx=\"50\" cy=\"34\" rx=\"19\" ry=\"22\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M40 24q4-7 10-7\" fill=\"none\" stroke=\"#F0EAF8\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><path d=\"M28 47h44l-13 28h13v13H28V75h13z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"58\" r=\"4\" fill=\"#FF8CC2\"/>",
  icecubetray: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"12\" y=\"28\" width=\"76\" height=\"48\" rx=\"8\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"20\" y=\"36\" width=\"16\" height=\"14\" rx=\"3\" fill=\"#E8F6FF\" stroke=\"#514168\" stroke-width=\"2.4\"/><rect x=\"42\" y=\"36\" width=\"16\" height=\"14\" rx=\"3\" fill=\"#E8F6FF\" stroke=\"#514168\" stroke-width=\"2.4\"/><rect x=\"64\" y=\"36\" width=\"16\" height=\"14\" rx=\"3\" fill=\"#E8F6FF\" stroke=\"#514168\" stroke-width=\"2.4\"/><rect x=\"20\" y=\"56\" width=\"16\" height=\"14\" rx=\"3\" fill=\"#E8F6FF\" stroke=\"#514168\" stroke-width=\"2.4\"/><rect x=\"42\" y=\"56\" width=\"16\" height=\"14\" rx=\"3\" fill=\"#E8F6FF\" stroke=\"#514168\" stroke-width=\"2.4\"/><rect x=\"64\" y=\"56\" width=\"16\" height=\"14\" rx=\"3\" fill=\"#E8F6FF\" stroke=\"#514168\" stroke-width=\"2.4\"/>",
  tupperware: "<ellipse cx=\"50\" cy=\"90\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"16\" y=\"40\" width=\"68\" height=\"44\" rx=\"9\" fill=\"#DCF3FF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"12\" y=\"30\" width=\"76\" height=\"14\" rx=\"6\" fill=\"#8AE0B5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"26\" y=\"54\" width=\"48\" height=\"18\" rx=\"4\" fill=\"#FFFFFF\" opacity=\".75\"/><path d=\"M22 35h22\" stroke=\"#FFFFFF\" stroke-width=\"2.4\" stroke-linecap=\"round\" opacity=\".75\"/>",
  bread: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M24 44q-12-10-4-22q12-10 30-10t30 10q8 12-4 22v42H24z\" fill=\"#FFF4D6\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M24 44q-12-10-4-22q12-10 30-10t30 10q8 12-4 22v42H24z\" fill=\"none\" stroke=\"#B87A4A\" stroke-width=\"6\"/><path d=\"M24 44q-12-10-4-22q12-10 30-10t30 10q8 12-4 22v42H24z\" fill=\"none\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  sandwich: "<ellipse cx=\"50\" cy=\"86\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><polygon points=\"14,76 86,76 50,22\" fill=\"#FFF4D6\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M22 68h56\" stroke=\"#8AE0B5\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M26 60h48\" stroke=\"#FF8DA1\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M30 52h40\" stroke=\"#FFE066\" stroke-width=\"5.5\" stroke-linecap=\"round\"/><polygon points=\"14,76 86,76 50,22\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  cheese: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><polygon points=\"14,78 86,78 86,38 14,56\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polygon points=\"14,56 86,38 56,22\" fill=\"#FFF4D6\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"38\" cy=\"68\" r=\"6\" fill=\"#F2B640\"/><circle cx=\"64\" cy=\"58\" r=\"7\" fill=\"#F2B640\"/><circle cx=\"74\" cy=\"72\" r=\"4\" fill=\"#F2B640\"/>",
  pizza: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M16 24q34-14 68 0L50 90z\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M16 24q34-14 68 0\" fill=\"none\" stroke=\"#D9A066\" stroke-width=\"11\" stroke-linecap=\"round\"/><circle cx=\"44\" cy=\"44\" r=\"6\" fill=\"#FF7A7A\" stroke=\"#514168\" stroke-width=\"2\"/><circle cx=\"60\" cy=\"48\" r=\"6\" fill=\"#FF7A7A\" stroke=\"#514168\" stroke-width=\"2\"/><circle cx=\"50\" cy=\"64\" r=\"5.5\" fill=\"#FF7A7A\" stroke=\"#514168\" stroke-width=\"2\"/>",
  grapes: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M50 24V12M50 18l14-6\" stroke=\"#A7E8C6\" stroke-width=\"6\" stroke-linecap=\"round\"/><circle cx=\"34\" cy=\"38\" r=\"10\" fill=\"#DCC6F5\" stroke=\"#514168\" stroke-width=\"3\"/><circle cx=\"50\" cy=\"38\" r=\"10\" fill=\"#DCC6F5\" stroke=\"#514168\" stroke-width=\"3\"/><circle cx=\"66\" cy=\"38\" r=\"10\" fill=\"#DCC6F5\" stroke=\"#514168\" stroke-width=\"3\"/><circle cx=\"42\" cy=\"54\" r=\"10\" fill=\"#DCC6F5\" stroke=\"#514168\" stroke-width=\"3\"/><circle cx=\"58\" cy=\"54\" r=\"10\" fill=\"#DCC6F5\" stroke=\"#514168\" stroke-width=\"3\"/><circle cx=\"36\" cy=\"70\" r=\"10\" fill=\"#DCC6F5\" stroke=\"#514168\" stroke-width=\"3\"/><circle cx=\"50\" cy=\"70\" r=\"10\" fill=\"#DCC6F5\" stroke=\"#514168\" stroke-width=\"3\"/><circle cx=\"64\" cy=\"70\" r=\"10\" fill=\"#DCC6F5\" stroke=\"#514168\" stroke-width=\"3\"/><circle cx=\"50\" cy=\"84\" r=\"10\" fill=\"#DCC6F5\" stroke=\"#514168\" stroke-width=\"3\"/>",
  pear: "<ellipse cx=\"50\" cy=\"94\" rx=\"26\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M50 22V10\" stroke=\"#B87A4A\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><path d=\"M50 18q13-8 19 2q-8 8-19-2z\" fill=\"#8AE0B5\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 22c14 0 14 20 22 36c10 20-4 34-22 34s-32-14-22-34c8-16 8-36 22-36z\" fill=\"#D4F573\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M34 54q2-12 9-16\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.6\" stroke-linecap=\"round\" opacity=\".78\"/>",
  lemon: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><ellipse cx=\"50\" cy=\"54\" rx=\"34\" ry=\"24\" transform=\"rotate(-22 50 54)\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"19\" cy=\"66\" r=\"6\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"81\" cy=\"42\" r=\"6\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M36 42q14-8 26-2\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" opacity=\".7\"/>",
  stapler: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"14\" y=\"68\" width=\"72\" height=\"14\" rx=\"6\" fill=\"#514168\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"26\" y=\"64\" width=\"44\" height=\"5\" rx=\"2\" fill=\"#C7C1DA\"/><path d=\"M18 68L68 30q12-8 18 4l-2 10-58 24z\" fill=\"#FF8CB8\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M34 52l30-20\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" opacity=\".6\"/>",
  holepunch: "<ellipse cx=\"50\" cy=\"92\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M20 44l56-22l7 15l-56 22z\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M16 61l62 21l-5 10l-62-21z\" fill=\"#5BA8F0\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"36\" y=\"42\" width=\"12\" height=\"14\" rx=\"3\" fill=\"#C7D2E0\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"24\" cy=\"54\" r=\"9.5\" fill=\"#514168\"/><circle cx=\"24\" cy=\"54\" r=\"3.5\" fill=\"#FFE066\"/>",
  protractor: "<ellipse cx=\"50\" cy=\"84\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M12 72a38 38 0 0 1 76 0z\" fill=\"#DCF3FF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M28 72a22 22 0 0 1 44 0z\" fill=\"#FAF8F5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 34v10M24 52l7 6M76 52l-7 6M35 39l4 8M65 39l-4 8\" stroke=\"#514168\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"68\" r=\"3\" fill=\"#FF7EB8\"/>",
  sharpener: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"22\" y=\"24\" width=\"56\" height=\"58\" rx=\"16\" fill=\"#A7E8C6\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"32\" y=\"38\" width=\"36\" height=\"28\" rx=\"6\" fill=\"#D8F5E6\" stroke=\"#514168\" stroke-width=\"2.6\"/><circle cx=\"50\" cy=\"52\" r=\"9\" fill=\"#514168\"/><path d=\"M32 32h18\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" opacity=\".7\"/><rect x=\"44\" y=\"66\" width=\"12\" height=\"8\" rx=\"3\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"2.2\"/>",
  binder: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"20\" y=\"14\" width=\"60\" height=\"76\" rx=\"8\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"20\" y=\"14\" width=\"16\" height=\"76\" rx=\"6\" fill=\"#7FB7EE\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"28\" cy=\"34\" r=\"4\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\"/><circle cx=\"28\" cy=\"52\" r=\"4\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\"/><circle cx=\"28\" cy=\"70\" r=\"4\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\"/><rect x=\"44\" y=\"28\" width=\"28\" height=\"14\" rx=\"3\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.2\"/>",
  binderclip: "<ellipse cx=\"50\" cy=\"93\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M39 42L27 16q-3-7 5-7q4 0 6 5l8 28M61 42l12-26q3-7-5-7q-4 0-6 5l-8 28\" fill=\"none\" stroke=\"#514168\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><path d=\"M22 83h56l-10-43H32z\" fill=\"#6D5C8A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"20\" y=\"74\" width=\"60\" height=\"10\" rx=\"5\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M38 50h24\" stroke=\"#FFFFFF\" stroke-width=\"2.4\" stroke-linecap=\"round\" opacity=\".55\"/>",
  sequins: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><circle cx=\"30\" cy=\"34\" r=\"11\" fill=\"#FF8CB8\" stroke=\"#514168\" stroke-width=\"2.8\"/><circle cx=\"30\" cy=\"34\" r=\"2.8\" fill=\"#FFFFFF\"/><circle cx=\"62\" cy=\"28\" r=\"11\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"2.8\"/><circle cx=\"62\" cy=\"28\" r=\"2.8\" fill=\"#FFFFFF\"/><circle cx=\"72\" cy=\"58\" r=\"11\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"2.8\"/><circle cx=\"72\" cy=\"58\" r=\"2.8\" fill=\"#FFFFFF\"/><circle cx=\"34\" cy=\"68\" r=\"11\" fill=\"#A7E8C6\" stroke=\"#514168\" stroke-width=\"2.8\"/><circle cx=\"34\" cy=\"68\" r=\"2.8\" fill=\"#FFFFFF\"/><circle cx=\"52\" cy=\"50\" r=\"11\" fill=\"#DCC6F5\" stroke=\"#514168\" stroke-width=\"2.8\"/><circle cx=\"52\" cy=\"50\" r=\"2.8\" fill=\"#FFFFFF\"/>",
  wipes: "<ellipse cx=\"50\" cy=\"92\" rx=\"34\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"16\" y=\"46\" width=\"68\" height=\"40\" rx=\"12\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M16 66h68v8a12 12 0 0 1-12 12H28a12 12 0 0 1-12-12z\" fill=\"#7FB7EE\" opacity=\".45\"/><rect x=\"16\" y=\"46\" width=\"68\" height=\"40\" rx=\"12\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"30\" y=\"38\" width=\"40\" height=\"14\" rx=\"7\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"45\" rx=\"14\" ry=\"4\" fill=\"#DCC6F5\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M40 44c-4-12 0-22 10-20 8 2 14-2 16 6-5 6-12 10-16 14z\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M45 30c3-2 8-1 11 1\" fill=\"none\" stroke=\"#A9D9FA\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><circle cx=\"34\" cy=\"70\" r=\"3\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"1.4\"/><circle cx=\"50\" cy=\"70\" r=\"3\" fill=\"#F8B9D5\" stroke=\"#514168\" stroke-width=\"1.4\"/><circle cx=\"66\" cy=\"70\" r=\"3\" fill=\"#A7E8C6\" stroke=\"#514168\" stroke-width=\"1.4\"/>",
  paintjar: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"28\" y=\"16\" width=\"44\" height=\"16\" rx=\"5\" fill=\"#514168\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"22\" y=\"32\" width=\"56\" height=\"58\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"22\" y=\"48\" width=\"56\" height=\"42\" rx=\"10\" fill=\"#FF8CB8\" stroke=\"#514168\" stroke-width=\"3\"/>",
  pastel: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"16\" y=\"24\" width=\"16\" height=\"62\" rx=\"4\" fill=\"#FF9F9F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"34\" y=\"20\" width=\"16\" height=\"66\" rx=\"4\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"52\" y=\"26\" width=\"16\" height=\"60\" rx=\"4\" fill=\"#A7E8C6\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"70\" y=\"22\" width=\"16\" height=\"64\" rx=\"4\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  caddy: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"34\" y=\"18\" width=\"10\" height=\"28\" rx=\"3\" fill=\"#FF8CB8\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"56\" y=\"22\" width=\"10\" height=\"24\" rx=\"3\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M14 44h72l-6 42H20z\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"44\" y=\"34\" width=\"12\" height=\"14\" rx=\"4\" fill=\"#7FB7EE\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  bed: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"14\" y=\"28\" width=\"12\" height=\"58\" rx=\"4\" fill=\"#D9A066\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"78\" y=\"48\" width=\"10\" height=\"38\" rx=\"4\" fill=\"#D9A066\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"24\" y=\"42\" width=\"22\" height=\"14\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"24\" y=\"52\" width=\"56\" height=\"24\" rx=\"6\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"24\" y=\"68\" width=\"56\" height=\"12\" rx=\"3\" fill=\"#F2D2A9\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  sofa: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"16\" y=\"28\" width=\"68\" height=\"36\" rx=\"12\" fill=\"#F8B9D5\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"8\" y=\"46\" width=\"16\" height=\"34\" rx=\"7\" fill=\"#FF8CB8\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"76\" y=\"46\" width=\"16\" height=\"34\" rx=\"7\" fill=\"#FF8CB8\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"22\" y=\"56\" width=\"56\" height=\"22\" rx=\"6\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M22 78v10M78 78v10\" stroke=\"#514168\" stroke-width=\"5\" stroke-linecap=\"round\"/>",
  chair: "<ellipse cx=\"50\" cy=\"94\" rx=\"30\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M30 56v34M70 56v34\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M34 58v26M66 58v26\" stroke=\"#B87F49\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"34\" y1=\"76\" x2=\"66\" y2=\"76\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"28\" y=\"16\" width=\"44\" height=\"28\" rx=\"8\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M36 22v16M50 22v16M64 22v16\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"33\" y=\"20\" width=\"34\" height=\"6\" rx=\"3\" fill=\"#FFF3C2\" opacity=\".7\"/><path d=\"M24 52h52a5 5 0 0 1 5 5v3a4 4 0 0 1-4 4H23a4 4 0 0 1-4-4v-3a5 5 0 0 1 5-5z\" fill=\"#D9A066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"28\" y=\"44\" width=\"6\" height=\"9\" fill=\"#D9A066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"66\" y=\"44\" width=\"6\" height=\"9\" fill=\"#D9A066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"26\" y=\"54\" width=\"48\" height=\"4\" rx=\"2\" fill=\"#F2C994\" opacity=\".65\"/>",
  bookshelf: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"18\" y=\"14\" width=\"64\" height=\"76\" rx=\"6\" fill=\"#D9A066\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"26\" y=\"22\" width=\"48\" height=\"28\" rx=\"2\" fill=\"#FFF9EF\" stroke=\"#514168\" stroke-width=\"2.4\"/><rect x=\"26\" y=\"56\" width=\"48\" height=\"26\" rx=\"2\" fill=\"#FFF9EF\" stroke=\"#514168\" stroke-width=\"2.4\"/><rect x=\"30\" y=\"26\" width=\"10\" height=\"24\" fill=\"#FF9F9F\" stroke=\"#514168\" stroke-width=\"2\"/><rect x=\"40\" y=\"29\" width=\"10\" height=\"21\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"2\"/><rect x=\"52\" y=\"24\" width=\"12\" height=\"26\" fill=\"#A7E8C6\" stroke=\"#514168\" stroke-width=\"2\"/><rect x=\"36\" y=\"60\" width=\"12\" height=\"22\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"2\"/><rect x=\"50\" y=\"62\" width=\"14\" height=\"20\" fill=\"#DCC6F5\" stroke=\"#514168\" stroke-width=\"2\"/>",
  rug: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><ellipse cx=\"50\" cy=\"54\" rx=\"43\" ry=\"29\" fill=\"#DCC6F5\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"54\" rx=\"32\" ry=\"21\" fill=\"#F8B9D5\" stroke=\"#FFFFFF\" stroke-width=\"3.2\" stroke-dasharray=\"5 5\"/><ellipse cx=\"50\" cy=\"54\" rx=\"20\" ry=\"13\" fill=\"#FFF9EF\" stroke=\"#E5D5F7\" stroke-width=\"2.4\"/><circle cx=\"50\" cy=\"54\" r=\"5\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"2\"/>",
  curtain: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M10 18h80\" stroke=\"#514168\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M16 18h28q-6 34-18 70H16z\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M56 18h28v70H74q-12-36-18-70z\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M16 58h18M66 58h18\" stroke=\"#FFE58F\" stroke-width=\"5\" stroke-linecap=\"round\"/>",
  vase: "<ellipse cx=\"50\" cy=\"94\" rx=\"26\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M46 42L30 22\" stroke=\"#514168\" stroke-width=\"5.2\" stroke-linecap=\"round\"/><path d=\"M46 42L30 22\" stroke=\"#7DE0B8\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M50 42V18\" stroke=\"#514168\" stroke-width=\"5.2\" stroke-linecap=\"round\"/><path d=\"M50 42V18\" stroke=\"#7DE0B8\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M54 42L70 24\" stroke=\"#514168\" stroke-width=\"5.2\" stroke-linecap=\"round\"/><path d=\"M54 42L70 24\" stroke=\"#7DE0B8\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><ellipse cx=\"38\" cy=\"36\" rx=\"6\" ry=\"3.2\" transform=\"rotate(-32 38 36)\" fill=\"#7DE0B8\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"63\" cy=\"36\" rx=\"6\" ry=\"3.2\" transform=\"rotate(32 63 36)\" fill=\"#7DE0B8\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M23 22c0-8 4-10 7-10s7 2 7 10c0 5-3 7-7 7s-7-2-7-7z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M25 14l5 5l5-5\" fill=\"none\" stroke=\"#514168\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><circle cx=\"70\" cy=\"23\" r=\"6.5\" fill=\"#CEB2F5\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"70\" cy=\"23\" r=\"2.6\" fill=\"#FFE066\"/><circle cx=\"50\" cy=\"11\" r=\"4.2\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"43\" cy=\"17\" r=\"4.2\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"57\" cy=\"17\" r=\"4.2\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"46\" cy=\"23\" r=\"4.2\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"54\" cy=\"23\" r=\"4.2\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"17\" r=\"4\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M36 40h28l-4 12c14 10 12 36-2 38H42c-14-2-16-28-2-38z\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"33\" y=\"38\" width=\"34\" height=\"6\" rx=\"3\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M33 66q17 6 34 0\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.2\" stroke-linecap=\"round\" opacity=\".85\"/><circle cx=\"41\" cy=\"75\" r=\"2.2\" fill=\"#FFFFFF\" opacity=\".85\"/><circle cx=\"50\" cy=\"77\" r=\"2.2\" fill=\"#FFFFFF\" opacity=\".85\"/><circle cx=\"59\" cy=\"75\" r=\"2.2\" fill=\"#FFFFFF\" opacity=\".85\"/><path d=\"M40 54c-4 6-5 15-3 23\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.6\" stroke-linecap=\"round\" opacity=\".7\"/>",
  trashcan: "<ellipse cx=\"50\" cy=\"94\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M28 34h44l-5 54a5 5 0 0 1-5 4H38a5 5 0 0 1-5-4z\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M38 44v38M50 44v38M62 44v38\" stroke=\"#7FB7EE\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><path d=\"M38 44v38M50 44v38M62 44v38\" stroke=\"#514168\" stroke-width=\"1.6\" stroke-linecap=\"round\" opacity=\".5\"/><rect x=\"24\" y=\"26\" width=\"52\" height=\"10\" rx=\"5\" fill=\"#7FB7EE\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M40 26v-5a4 4 0 0 1 4-4h12a4 4 0 0 1 4 4v5\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"29\" y=\"28\" width=\"22\" height=\"3\" rx=\"1.5\" fill=\"#FFFFFF\" opacity=\".65\"/>",
  hamper: "<ellipse cx=\"50\" cy=\"94\" rx=\"32\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M20 34h60l-8 54H28z\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"17\" y=\"26\" width=\"66\" height=\"11\" rx=\"5.5\" fill=\"#FF7EB8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"37\" y=\"42\" width=\"26\" height=\"8\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M32 60h36M34 72h32\" stroke=\"#FFFFFF\" stroke-width=\"2.6\" stroke-dasharray=\"4 4\" opacity=\".8\"/>",
  mop: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M50 10v52\" stroke=\"#D9A066\" stroke-width=\"7\" stroke-linecap=\"round\"/><rect x=\"34\" y=\"58\" width=\"32\" height=\"10\" rx=\"4\" fill=\"#FF8CB8\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M26 68h48l8 22H18z\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M34 68v22M46 68v22M58 68v22M70 68v22\" stroke=\"#FFFFFF\" stroke-width=\"2.6\"/>",
  detergent: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"46\" y=\"10\" width=\"20\" height=\"12\" rx=\"4\" fill=\"#FF8CB8\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M26 30q0-10 12-10h30q10 0 10 10v54q0 6-6 6H32q-6 0-6-6z\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"34\" y=\"40\" width=\"12\" height=\"24\" rx=\"6\" fill=\"#FFF9EF\" stroke=\"#514168\" stroke-width=\"3\"/>",
  hairdryer: "<ellipse cx=\"50\" cy=\"94\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M34 52l-6 36l14 2l8-36z\" fill=\"#FF8CC2\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M18 30h46l18-8v38l-18-8H18q-8 0-8-11t8-11z\" fill=\"#CEB2F5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"28\" cy=\"41\" r=\"6\" fill=\"#FFFFFF\" opacity=\".7\"/><path d=\"M87 34h7M89 42h6M87 50h7\" stroke=\"#7CC4F8\" stroke-width=\"2.6\" stroke-linecap=\"round\"/>",
  bathtub: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M20 48V24q0-10 12-10\" fill=\"none\" stroke=\"#C7C1DA\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M12 48h76v18q0 18-20 18H32q-20 0-20-18z\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"42\" cy=\"42\" r=\"8\" fill=\"#D7EEFC\" stroke=\"#89C4E8\" stroke-width=\"2.4\"/><circle cx=\"58\" cy=\"40\" r=\"10\" fill=\"#D7EEFC\" stroke=\"#89C4E8\" stroke-width=\"2.4\"/><path d=\"M28 84l-4 8M72 84l4 8\" stroke=\"#514168\" stroke-width=\"5\" stroke-linecap=\"round\"/>",
  bathmat: "<ellipse cx=\"50\" cy=\"86\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"14\" y=\"42\" width=\"72\" height=\"38\" rx=\"14\" fill=\"#A7E8C6\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"22\" y=\"50\" width=\"56\" height=\"22\" rx=\"8\" fill=\"#D7F6E5\" stroke=\"#514168\" stroke-width=\"1.8\" stroke-dasharray=\"4 3\"/><path d=\"M28 60q6-5 12 0t12 0 12 0 8-1\" fill=\"none\" stroke=\"#6CC49E\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><circle cx=\"30\" cy=\"40\" r=\"2.2\" fill=\"#A7E8C6\"/><circle cx=\"44\" cy=\"40\" r=\"2.2\" fill=\"#A7E8C6\"/><circle cx=\"58\" cy=\"40\" r=\"2.2\" fill=\"#A7E8C6\"/><circle cx=\"72\" cy=\"40\" r=\"2.2\" fill=\"#A7E8C6\"/><path d=\"M18 32a5 5 0 0 1 5-5M76 34a4 4 0 0 1 4-4\" fill=\"none\" stroke=\"#A9D9FA\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><circle cx=\"24\" cy=\"24\" r=\"4\" fill=\"#FFFFFF\" stroke=\"#A9D9FA\" stroke-width=\"2\"/><circle cx=\"80\" cy=\"24\" r=\"3\" fill=\"#FFFFFF\" stroke=\"#A9D9FA\" stroke-width=\"2\"/>",
  alarmclock: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><circle cx=\"26\" cy=\"24\" r=\"11\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"74\" cy=\"24\" r=\"11\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M30 82l-8 8M70 82l8 8\" stroke=\"#514168\" stroke-width=\"6\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"54\" r=\"30\" fill=\"#FF9F9F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"54\" r=\"22\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"3\"/><path d=\"M50 54V38M50 54l12 8\" stroke=\"#514168\" stroke-width=\"4\" stroke-linecap=\"round\"/>",
  tablet: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"18\" y=\"14\" width=\"64\" height=\"76\" rx=\"12\" fill=\"#514168\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"25\" y=\"22\" width=\"50\" height=\"56\" rx=\"5\" fill=\"#A9D9FA\"/><circle cx=\"50\" cy=\"84\" r=\"3.5\" fill=\"#FFFFFF\"/><rect x=\"32\" y=\"32\" width=\"14\" height=\"14\" rx=\"4\" fill=\"#FFE58F\"/><rect x=\"52\" y=\"32\" width=\"14\" height=\"14\" rx=\"4\" fill=\"#FF8CB8\"/><rect x=\"32\" y=\"52\" width=\"34\" height=\"14\" rx=\"4\" fill=\"#A7E8C6\"/>",
  necklace: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M22 22c0 54 56 54 56 0\" fill=\"none\" stroke=\"#514168\" stroke-width=\"3.6\"/><circle cx=\"50\" cy=\"64\" r=\"10\" fill=\"#FF8CB8\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"34\" cy=\"58\" r=\"6.5\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"2.4\"/><circle cx=\"66\" cy=\"58\" r=\"6.5\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"2.4\"/><circle cx=\"26\" cy=\"44\" r=\"5.5\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"2.4\"/><circle cx=\"74\" cy=\"44\" r=\"5.5\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"2.4\"/>",
  purse: "<ellipse cx=\"50\" cy=\"94\" rx=\"32\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M34 40V28a16 16 0 0 1 32 0v12\" fill=\"none\" stroke=\"#514168\" stroke-width=\"5.2\" stroke-linecap=\"round\"/><path d=\"M18 40h64l-6 44q-2 6-8 6H32q-6 0-8-6z\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M18 40q32 24 64 0\" fill=\"#FFB8D8\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"56\" r=\"5.5\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  dress: "<ellipse cx=\"50\" cy=\"94\" rx=\"30\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M36 22l-10 8 8 10 6-6v12h20V34l6 6 8-10-10-8c-4 6-24 6-28 0z\" fill=\"#F8B9D5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M40 46h20l18 40c-12 6-44 6-56 0z\" fill=\"#F8B9D5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M40 46h20\" stroke=\"#FF8CB8\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M40 46h20\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"46\" r=\"3.5\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M42 54l-8 28M58 54l8 28M50 54v30\" fill=\"none\" stroke=\"#E08AB4\" stroke-width=\"1.8\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"38\" cy=\"68\" r=\"2.2\" fill=\"#FFFFFF\" opacity=\".8\"/><circle cx=\"62\" cy=\"72\" r=\"2.2\" fill=\"#FFFFFF\" opacity=\".8\"/>",
  pants: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M26 16h48v74H56L50 48l-6 42H26z\" fill=\"#7FB7EE\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"26\" y=\"16\" width=\"48\" height=\"12\" rx=\"3\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 28v16M30 34q8 8 12 0M58 34q6 8 12 0\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M28 80h14M58 80h14\" stroke=\"#FFE58F\" stroke-width=\"3.4\" stroke-linecap=\"round\"/>",
  headband: "<ellipse cx=\"50\" cy=\"91\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M22 82C16 67 16 44 24 30C30 19 40 15 50 15C60 15 70 19 76 30C84 44 84 67 78 82C76 85 71 84 71 80C75 67 75 46 69 34C64 25 58 22 50 22C42 22 36 25 31 34C25 46 25 67 29 80C29 84 24 85 22 82Z\" fill=\"#CEB2F5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><path d=\"M24 46c0-9 3-16 8-22\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".7\"/><g transform=\"rotate(8 50 20)\"><path d=\"M47 19C39 8 28 10 29 20C30 29 40 29 47 22Z\" fill=\"#FF8CC2\" stroke=\"#514168\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M53 19C61 8 72 10 71 20C70 29 60 29 53 22Z\" fill=\"#FF8CC2\" stroke=\"#514168\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><rect x=\"45.5\" y=\"14\" width=\"9\" height=\"12\" rx=\"4.5\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.2\"/></g>",
  barbie: "<ellipse cx=\"50\" cy=\"95\" rx=\"31\" ry=\"3.8\" fill=\"#514168\" opacity=\".14\"/><path d=\"M62 19c14-5 24 8 18 27c-3 10-8 16-14 14c4-7 5-15 1-23c-2-5-5-9-5-18z\" fill=\"#FFE17D\" stroke=\"#514168\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M71 27c6 7 6 18 0 26\" fill=\"none\" stroke=\"#FFF6C9\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M35 23c-6 8-8 22-3 34c5 2 10 0 11-5l-4-12h22l-4 12c1 5 6 7 11 5c5-12 3-26-3-34z\" fill=\"#F4C24D\" stroke=\"#514168\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"62\" cy=\"20\" r=\"4\" fill=\"#FF5BA4\" stroke=\"#514168\" stroke-width=\"1.8\"/><path d=\"M63 18l6-4l-1 6z\" fill=\"#FF8CC2\" stroke=\"#514168\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><path d=\"M40 46Q29 45 25 36\" fill=\"none\" stroke=\"#514168\" stroke-width=\"7.8\" stroke-linecap=\"round\"/><path d=\"M40 46Q29 45 25 36\" fill=\"none\" stroke=\"#FAD6BE\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><path d=\"M60 46Q73 48 72 58\" fill=\"none\" stroke=\"#514168\" stroke-width=\"7.8\" stroke-linecap=\"round\"/><path d=\"M60 46Q73 48 72 58\" fill=\"none\" stroke=\"#FAD6BE\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><path d=\"M39 55C26 65, 19 79, 22 89q8 5 16 1q12 6 24 0q8 4 16-1C81 79, 74 65, 61 55z\" fill=\"#FF7EB8\" stroke=\"#514168\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M42 56C35 66, 30 78, 32 88q9 4 18 0q9 4 18 0C70 78, 65 66, 58 56z\" fill=\"#FFB3D6\"/><path d=\"M46 56L41 88q9 3 18 0L54 56z\" fill=\"#FFE0EF\" opacity=\".88\"/><path d=\"M33 67C29 74, 27 81, 28 86M67 67C71 74, 73 81, 72 86\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2\" stroke-linecap=\"round\" opacity=\".65\"/><path d=\"M23 86q7.5 3.5 15 0q12.5 5 25 0q7.5 3.5 14 0\" fill=\"none\" stroke=\"#FFE0EF\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M40 43q5 4 10 1q5 3 10-1l1.5 13q-11.5 3-23 0z\" fill=\"#FF5BA4\" stroke=\"#514168\" stroke-width=\"2.3\" stroke-linejoin=\"round\"/><path d=\"M39 56q11 2.6 22 0\" fill=\"none\" stroke=\"#FFE066\" stroke-width=\"4.2\" stroke-linecap=\"round\"/><path d=\"M50 56l-6-3.2v6.4zM50 56l6-3.2v6.4z\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><circle cx=\"50\" cy=\"56\" r=\"2.2\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"1.4\"/><rect x=\"46.8\" y=\"37.5\" width=\"6.4\" height=\"6.5\" rx=\"2.2\" fill=\"#FAD6BE\" stroke=\"#514168\" stroke-width=\"2\"/><circle cx=\"46.5\" cy=\"42.5\" r=\"1.2\" fill=\"#FFFFFF\"/><circle cx=\"50\" cy=\"43.5\" r=\"1.2\" fill=\"#FFFFFF\"/><circle cx=\"53.5\" cy=\"42.5\" r=\"1.2\" fill=\"#FFFFFF\"/><ellipse cx=\"50\" cy=\"27\" rx=\"13\" ry=\"12.2\" fill=\"#FAD6BE\" stroke=\"#514168\" stroke-width=\"2.4\"/><path d=\"M36 25c0-10 7-15.5 15-15c7 .5 12.5 5 12.5 14c-4-5-9-7-14-5c-5 2-9 5-13.5 6z\" fill=\"#FFE17D\" stroke=\"#514168\" stroke-width=\"2.3\" stroke-linejoin=\"round\"/><path d=\"M41 16q8-3.5 15-1\" fill=\"none\" stroke=\"#FFF6C9\" stroke-width=\"2.1\" stroke-linecap=\"round\"/><path d=\"M41.8 25.5q2-2.2 4.8-1.5M53.4 24q2.8-.7 4.8 1.5\" fill=\"none\" stroke=\"#514168\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><ellipse cx=\"44.8\" cy=\"28\" rx=\"2.5\" ry=\"2.9\" fill=\"#514168\"/><ellipse cx=\"55.2\" cy=\"28\" rx=\"2.5\" ry=\"2.9\" fill=\"#514168\"/><path d=\"M43 29.8q1.8 1.2 3.6 0M53.4 29.8q1.8 1.2 3.6 0\" stroke=\"#7CC0FF\" stroke-width=\"1.4\" stroke-linecap=\"round\" fill=\"none\"/><circle cx=\"44\" cy=\"27\" r=\"1.1\" fill=\"#FFFFFF\"/><circle cx=\"54.4\" cy=\"27\" r=\"1.1\" fill=\"#FFFFFF\"/><ellipse cx=\"40.5\" cy=\"32\" rx=\"2.6\" ry=\"1.4\" fill=\"#FF8CB8\" opacity=\".68\"/><ellipse cx=\"59.5\" cy=\"32\" rx=\"2.6\" ry=\"1.4\" fill=\"#FF8CB8\" opacity=\".68\"/><path d=\"M47 33.8q3 2.8 6 0\" fill=\"none\" stroke=\"#E04B8B\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M42 13l3-4l2.5 3.5l2.5-5.5l2.5 5.5l2.5-3.5l3 4z\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"1.7\" stroke-linejoin=\"round\"/><circle cx=\"50\" cy=\"11.5\" r=\"1.5\" fill=\"#FF5BA4\"/><path d=\"M18 22l1.2 3l3 1.2l-3 1.2l-1.2 3l-1.2-3l-3-1.2l3-1.2z\" fill=\"#FFE066\"/><path d=\"M84 62l1.2 3l3 1.2l-3 1.2l-1.2 3l-1.2-3l-3-1.2l3-1.2z\" fill=\"#FFE066\"/><circle cx=\"19\" cy=\"70\" r=\"2\" fill=\"#FFB3D6\"/><circle cx=\"83\" cy=\"21\" r=\"2\" fill=\"#FFB3D6\"/>",
  mermaid: "<ellipse cx=\"50\" cy=\"95\" rx=\"28\" ry=\"3.8\" fill=\"#514168\" opacity=\".14\"/><path d=\"M35 20c-11 6-15 20-8 31c-2 4-1 10 5 11c5 1 11-5 11-12h14c0 7 6 13 11 12c6-1 7-7 5-11c7-11 3-25-8-31c-5-7-25-7-30 0z\" fill=\"#FF79AB\" stroke=\"#514168\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M29 30c-3 8 0 16 4 21M71 30c3 8 0 16-4 21\" fill=\"none\" stroke=\"#FFC2D9\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M40 45Q29 44 25 36\" fill=\"none\" stroke=\"#514168\" stroke-width=\"7.8\" stroke-linecap=\"round\"/><path d=\"M40 45Q29 44 25 36\" fill=\"none\" stroke=\"#FAD6BE\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><path d=\"M60 45Q71 48 75 42\" fill=\"none\" stroke=\"#514168\" stroke-width=\"7.8\" stroke-linecap=\"round\"/><path d=\"M60 45Q71 48 75 42\" fill=\"none\" stroke=\"#FAD6BE\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><path d=\"M41.5 42h17l-1.5 14h-14z\" fill=\"#FAD6BE\" stroke=\"#514168\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M41 44q4.5-4.5 9 0q4.5-4.5 9 0q-2 7-9 4.5q-7 2.5-9-4.5z\" fill=\"#C9A8F5\" stroke=\"#514168\" stroke-width=\"2.1\" stroke-linejoin=\"round\"/><path d=\"M45.5 43.5v4.5M54.5 43.5v4.5\" stroke=\"#9B75CC\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"46.5\" r=\"1.7\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"1\"/><path d=\"M58 80c-4 8-13 13-18 9c4-6 9-10 14-12c5 1 11 4 17 2c6-2 10-8 12-13c-7 0-15 4-21 10z\" fill=\"#9CEFE0\" stroke=\"#514168\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M56 81l-8 5M62 79l12-4\" stroke=\"#3FB09B\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><path d=\"M42 54C36 66, 40 80, 56 83L61 78C50 74, 53 64, 58 54z\" fill=\"#5BD6BA\" stroke=\"#514168\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M45 56C41 66, 44 76, 54 79\" fill=\"none\" stroke=\"#9CEFE0\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".8\"/><path d=\"M42 62q4 3 8 0q4 3 7 0M41 68q4 3 8 0q4 3 6 0M44 74q4 3 8 0\" fill=\"none\" stroke=\"#2D8C78\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"M41 53q-5 3-3 8q7-1 12-4q5 3 12 4q2-5-3-8q-9 3-18 0z\" fill=\"#9CEFE0\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\"/><rect x=\"46.8\" y=\"36.5\" width=\"6.4\" height=\"6\" rx=\"2\" fill=\"#FAD6BE\" stroke=\"#514168\" stroke-width=\"2\"/><ellipse cx=\"50\" cy=\"26.5\" rx=\"12.8\" ry=\"12\" fill=\"#FAD6BE\" stroke=\"#514168\" stroke-width=\"2.4\"/><path d=\"M37 25c0-10 7-15 15-14.5c7 .5 11.5 5 11.5 13c-4-4-8-6-13-4c-4.5 2-8.5 5-13.5 5.5z\" fill=\"#FF79AB\" stroke=\"#514168\" stroke-width=\"2.3\" stroke-linejoin=\"round\"/><path d=\"M42 15.5q7-3 14-1\" fill=\"none\" stroke=\"#FFC2D9\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M61 14l1.7 3.3l3.6.5l-2.6 2.5l.6 3.6l-3.3-1.7l-3.3 1.7l.6-3.6l-2.6-2.5l3.6-.5z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><path d=\"M42 25q2-2 4.6-1.3M53.4 23.7q2.6-.7 4.6 1.3\" fill=\"none\" stroke=\"#514168\" stroke-width=\"1.7\" stroke-linecap=\"round\"/><ellipse cx=\"44.8\" cy=\"27.5\" rx=\"2.4\" ry=\"2.8\" fill=\"#514168\"/><ellipse cx=\"55.2\" cy=\"27.5\" rx=\"2.4\" ry=\"2.8\" fill=\"#514168\"/><path d=\"M43 29.2q1.8 1.2 3.6 0M53.4 29.2q1.8 1.2 3.6 0\" stroke=\"#5BD6BA\" stroke-width=\"1.4\" stroke-linecap=\"round\" fill=\"none\"/><circle cx=\"44\" cy=\"26.6\" r=\"1.1\" fill=\"#FFFFFF\"/><circle cx=\"54.4\" cy=\"26.6\" r=\"1.1\" fill=\"#FFFFFF\"/><ellipse cx=\"40.8\" cy=\"31.5\" rx=\"2.5\" ry=\"1.4\" fill=\"#FF8CB8\" opacity=\".68\"/><ellipse cx=\"59.2\" cy=\"31.5\" rx=\"2.5\" ry=\"1.4\" fill=\"#FF8CB8\" opacity=\".68\"/><path d=\"M47 33q3 2.8 6 0\" fill=\"none\" stroke=\"#E04B8B\" stroke-width=\"2\" stroke-linecap=\"round\"/><circle cx=\"19\" cy=\"24\" r=\"3.5\" fill=\"#DCF6FF\" stroke=\"#7AC8EA\" stroke-width=\"1.6\"/><circle cx=\"18\" cy=\"22.8\" r=\"1\" fill=\"#FFFFFF\"/><circle cx=\"80\" cy=\"28\" r=\"2.8\" fill=\"#DCF6FF\" stroke=\"#7AC8EA\" stroke-width=\"1.5\"/><circle cx=\"22\" cy=\"64\" r=\"2.5\" fill=\"#DCF6FF\" stroke=\"#7AC8EA\" stroke-width=\"1.4\"/>",
  fairy: "<ellipse cx=\"50\" cy=\"95\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M46 47C29 21 9 25 13 46C16 57 32 58 46 53z\" fill=\"#D5F3FF\" stroke=\"#514168\" stroke-width=\"2.3\" stroke-linejoin=\"round\"/><path d=\"M54 47C71 21 91 25 87 46C84 57 68 58 54 53z\" fill=\"#D5F3FF\" stroke=\"#514168\" stroke-width=\"2.3\" stroke-linejoin=\"round\"/><path d=\"M47 52C31 55 20 67 27 75C35 79 44 69 48 56z\" fill=\"#F0E2FF\" stroke=\"#514168\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M53 52C69 55 80 67 73 75C65 79 56 69 52 56z\" fill=\"#F0E2FF\" stroke=\"#514168\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M20 40q10-9 19 4M80 40q-10-9-19 4\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M24 46q6 4 12 2M76 46q-6 4-12 2\" fill=\"none\" stroke=\"#9FD9F8\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><circle cx=\"21\" cy=\"38\" r=\"2.6\" fill=\"#FFB3D6\"/><circle cx=\"79\" cy=\"38\" r=\"2.6\" fill=\"#FFB3D6\"/><circle cx=\"31\" cy=\"68\" r=\"2.2\" fill=\"#FFE066\"/><circle cx=\"69\" cy=\"68\" r=\"2.2\" fill=\"#FFE066\"/><path d=\"M44 74v13M56 74v13\" stroke=\"#514168\" stroke-width=\"7.2\" stroke-linecap=\"round\"/><path d=\"M44 74v13M56 74v13\" stroke=\"#FAD6BE\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><path d=\"M38 87q6-3 9 1q-2 4-8 3q-3-1-1-4zM53 88q3-4 9-1q2 3-1 4q-6 1-8-3z\" fill=\"#7DE0B8\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M59 46Q70 43 75 34\" fill=\"none\" stroke=\"#514168\" stroke-width=\"7.6\" stroke-linecap=\"round\"/><path d=\"M59 46Q70 43 75 34\" fill=\"none\" stroke=\"#FAD6BE\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><path d=\"M75 34L84 18\" stroke=\"#514168\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M75 34L84 18\" stroke=\"#FFE066\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M84 10l2.3 4.6l5 .7l-3.6 3.5l.9 5l-4.6-2.4l-4.6 2.4l.9-5l-3.6-3.5l5-.7z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><path d=\"M41 46Q30 50 26 57\" fill=\"none\" stroke=\"#514168\" stroke-width=\"7.6\" stroke-linecap=\"round\"/><path d=\"M41 46Q30 50 26 57\" fill=\"none\" stroke=\"#FAD6BE\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><path d=\"M41 55L29 79l11-4l10 7l10-7l11 4L59 55z\" fill=\"#9CE8C4\" stroke=\"#514168\" stroke-width=\"2.3\" stroke-linejoin=\"round\"/><path d=\"M40 54L33 70q6 4 9-1q4 7 8 0q4 7 8 0q3 5 9 1L60 54z\" fill=\"#CEB2F5\" stroke=\"#514168\" stroke-width=\"2.3\" stroke-linejoin=\"round\"/><path d=\"M42 43h16l2 12H40z\" fill=\"#B68DF2\" stroke=\"#514168\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M40 54.5q10 2.5 20 0\" stroke=\"#FFE066\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><path d=\"M50 55l-3.5-2v4zM50 55l3.5-2v4z\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"1.2\"/><circle cx=\"50\" cy=\"11.5\" r=\"6.8\" fill=\"#FFE073\" stroke=\"#514168\" stroke-width=\"2.3\"/><path d=\"M47 9.5q3-2 6 0\" fill=\"none\" stroke=\"#FFF6C9\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><path d=\"M38 30c-5 5-5 11-1 13M62 30c5 5 5 11 1 13\" fill=\"#FFE073\" stroke=\"#514168\" stroke-width=\"2.1\" stroke-linejoin=\"round\"/><rect x=\"46.8\" y=\"37\" width=\"6.4\" height=\"6\" rx=\"2\" fill=\"#FAD6BE\" stroke=\"#514168\" stroke-width=\"2\"/><ellipse cx=\"50\" cy=\"27.5\" rx=\"12.5\" ry=\"11.5\" fill=\"#FAD6BE\" stroke=\"#514168\" stroke-width=\"2.4\"/><path d=\"M37.5 26c0-9.5 6.5-14 12.5-14s12.5 4.5 12.5 14c-3.5-4-7.5-6-12.5-4c-5-2-9 0-12.5 4z\" fill=\"#FFE073\" stroke=\"#514168\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><circle cx=\"43.2\" cy=\"16.2\" r=\"2.9\" fill=\"#FF8CC2\" stroke=\"#514168\" stroke-width=\"1.3\"/><circle cx=\"50\" cy=\"15\" r=\"3.2\" fill=\"#9CE8C4\" stroke=\"#514168\" stroke-width=\"1.3\"/><circle cx=\"56.8\" cy=\"16.2\" r=\"2.9\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"1.3\"/><path d=\"M42.2 26.2q2-1.8 4.4-1.2M53.4 25q2.4-.6 4.4 1.2\" fill=\"none\" stroke=\"#514168\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><ellipse cx=\"44.8\" cy=\"28.6\" rx=\"2.3\" ry=\"2.7\" fill=\"#514168\"/><ellipse cx=\"55.2\" cy=\"28.6\" rx=\"2.3\" ry=\"2.7\" fill=\"#514168\"/><circle cx=\"44\" cy=\"27.6\" r=\"1\" fill=\"#FFFFFF\"/><circle cx=\"54.4\" cy=\"27.6\" r=\"1\" fill=\"#FFFFFF\"/><ellipse cx=\"41\" cy=\"32.2\" rx=\"2.5\" ry=\"1.3\" fill=\"#FF8CB8\" opacity=\".68\"/><ellipse cx=\"59\" cy=\"32.2\" rx=\"2.5\" ry=\"1.3\" fill=\"#FF8CB8\" opacity=\".68\"/><path d=\"M47.2 33.8q2.8 2.6 5.6 0\" fill=\"none\" stroke=\"#E04B8B\" stroke-width=\"1.9\" stroke-linecap=\"round\"/><path d=\"M18 19l1.3 2.8l2.8 1.3l-2.8 1.3l-1.3 2.8l-1.3-2.8l-2.8-1.3l2.8-1.3z\" fill=\"#FFE066\"/><path d=\"M84 61l1 2.2l2.2 1l-2.2 1l-1 2.2l-1-2.2l-2.2-1l2.2-1z\" fill=\"#FFE066\"/><circle cx=\"71\" cy=\"14\" r=\"1.8\" fill=\"#FFE066\"/><circle cx=\"20\" cy=\"74\" r=\"1.9\" fill=\"#CEB2F5\"/>",
  fashioncloset: "<ellipse cx=\"50\" cy=\"93\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"21\" y=\"84\" width=\"10\" height=\"8\" rx=\"4\" fill=\"#FF8CC2\" stroke=\"#514168\" stroke-width=\"2\"/><rect x=\"69\" y=\"84\" width=\"10\" height=\"8\" rx=\"4\" fill=\"#FF8CC2\" stroke=\"#514168\" stroke-width=\"2\"/><path d=\"M18 22c10-12 54-12 64 0z\" fill=\"#FF8CC2\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"20\" width=\"72\" height=\"66\" rx=\"9\" fill=\"#FFC5DF\" stroke=\"#514168\" stroke-width=\"2.6\"/><rect x=\"21\" y=\"26\" width=\"27\" height=\"39\" rx=\"5\" fill=\"#FFF7FC\" stroke=\"#514168\" stroke-width=\"2\"/><path d=\"M25 32h19\" fill=\"none\" stroke=\"#9B8EB5\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M34.5 32v4\" fill=\"none\" stroke=\"#514168\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><path d=\"M30 36h9l4 19q-8.5 3-17 0z\" fill=\"#CEB2F5\" stroke=\"#514168\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><path d=\"M29 44h11\" fill=\"none\" stroke=\"#FFE066\" stroke-width=\"3\" stroke-linecap=\"round\"/><rect x=\"52\" y=\"26\" width=\"27\" height=\"39\" rx=\"5\" fill=\"#FFF7FC\" stroke=\"#514168\" stroke-width=\"2\"/><ellipse cx=\"65.5\" cy=\"45.5\" rx=\"8.5\" ry=\"13\" fill=\"#DCF3FF\" stroke=\"#FF8CC2\" stroke-width=\"2.8\"/><path d=\"M61 41l5-4\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><rect x=\"21\" y=\"70\" width=\"58\" height=\"11\" rx=\"4\" fill=\"#FFF7FC\" stroke=\"#514168\" stroke-width=\"2\"/><circle cx=\"45\" cy=\"46\" r=\"2.5\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"1.6\"/><circle cx=\"55\" cy=\"46\" r=\"2.5\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"1.6\"/><circle cx=\"50\" cy=\"75.5\" r=\"2.5\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"1.6\"/><path d=\"M50 5l1.9 3.8 4.2.6-3 3 .7 4.2-3.8-2-3.8 2 .7-4.2-3-3 4.2-.6z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>",
  stroller: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M12 24h10l9 42h42\" fill=\"none\" stroke=\"#514168\" stroke-width=\"4.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M32 66l12-12m28 12L58 54\" stroke=\"#514168\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><circle cx=\"32\" cy=\"81\" r=\"9.5\" fill=\"#514168\"/><circle cx=\"32\" cy=\"81\" r=\"5\" fill=\"#FFE58F\"/><circle cx=\"32\" cy=\"81\" r=\"2\" fill=\"#FFFFFF\"/><circle cx=\"70\" cy=\"81\" r=\"9.5\" fill=\"#514168\"/><circle cx=\"70\" cy=\"81\" r=\"5\" fill=\"#FFE58F\"/><circle cx=\"70\" cy=\"81\" r=\"2\" fill=\"#FFFFFF\"/><path d=\"M44 48a28 28 0 0 1 32-16l-2 20H44z\" fill=\"#FF7EB8\" stroke=\"#514168\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M56 32l-4 18M68 33l-1 17\" stroke=\"#FFB3D6\" stroke-width=\"2\"/><path d=\"M24 49h54c-1 18-12 26-27 26s-26-8-27-26z\" fill=\"#FFC2DE\" stroke=\"#514168\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M25 53q5 4 10 0q5 4 10 0q6 4 11 0q5 4 10 0q5 4 10 0\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"14\" cy=\"24\" r=\"4\" fill=\"#FF5BA4\" stroke=\"#514168\" stroke-width=\"2\"/>",
  teaset: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><ellipse cx=\"50\" cy=\"79\" rx=\"44\" ry=\"12\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"2.5\"/><ellipse cx=\"50\" cy=\"76\" rx=\"37\" ry=\"8\" fill=\"#FFF3C4\"/><path d=\"M20 53q-8-5-11 2q3 6 12 8z\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M46 47q10-2 8 10q-2 10-10 8\" fill=\"none\" stroke=\"#514168\" stroke-width=\"4.8\" stroke-linecap=\"round\"/><path d=\"M46 47q10-2 8 10q-2 10-10 8\" fill=\"none\" stroke=\"#FF9FC9\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><ellipse cx=\"34\" cy=\"59\" rx=\"16.5\" ry=\"14\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2.5\"/><path d=\"M24 46q10-10 20 0z\" fill=\"#FF66AA\" stroke=\"#514168\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><circle cx=\"34\" cy=\"39\" r=\"3.4\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"2\"/><path d=\"M24 58q4 6 10 2\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.4\" stroke-linecap=\"round\" opacity=\".75\"/><circle cx=\"40\" cy=\"60\" r=\"2\" fill=\"#FFFFFF\" opacity=\".85\"/><ellipse cx=\"70\" cy=\"74\" rx=\"14\" ry=\"4\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\"/><path d=\"M60 56h20v8q0 10-10 10t-10-10z\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"2.3\" stroke-linejoin=\"round\"/><path d=\"M80 58h4q5 0 5 5t-5 5h-4\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><path d=\"M66 50q2-5 0-9M73 48q2-5 0-9\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.2\" stroke-linecap=\"round\" opacity=\".85\"/>",
  vanity: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M22 68l-3 22M78 68l3 22\" stroke=\"#FF66AA\" stroke-width=\"6.5\" stroke-linecap=\"round\"/><path d=\"M22 68l-3 22M78 68l3 22\" stroke=\"#514168\" stroke-width=\"1.6\" stroke-linecap=\"round\" opacity=\".35\"/><rect x=\"14\" y=\"56\" width=\"72\" height=\"14\" rx=\"5\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2.5\"/><rect x=\"34\" y=\"60\" width=\"32\" height=\"7\" rx=\"3\" fill=\"#FFF0F6\" stroke=\"#514168\" stroke-width=\"1.8\"/><circle cx=\"50\" cy=\"63.5\" r=\"2.2\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"1.4\"/><ellipse cx=\"50\" cy=\"33\" rx=\"22\" ry=\"23\" fill=\"#FF7EB8\" stroke=\"#514168\" stroke-width=\"2.5\"/><ellipse cx=\"50\" cy=\"33\" rx=\"15\" ry=\"16\" fill=\"#DCF3FF\" stroke=\"#514168\" stroke-width=\"2.1\"/><path d=\"M41 25l8-8M41 36l13-13\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"32\" cy=\"25\" r=\"2\" fill=\"#FFE58F\"/><circle cx=\"32\" cy=\"40\" r=\"2\" fill=\"#FFE58F\"/><circle cx=\"68\" cy=\"25\" r=\"2\" fill=\"#FFE58F\"/><circle cx=\"68\" cy=\"40\" r=\"2\" fill=\"#FFE58F\"/><path d=\"M50 8l2 3.2l3.5.5l-2.5 2.4l.6 3.5l-3.6-1.8l-3.6 1.8l.6-3.5l-2.5-2.4l3.5-.5z\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"1.5\"/><rect x=\"20\" y=\"47\" width=\"8\" height=\"9\" rx=\"2\" fill=\"#CEB2F5\" stroke=\"#514168\" stroke-width=\"1.6\"/><rect x=\"22\" y=\"43\" width=\"4\" height=\"4\" rx=\"1\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"1.4\"/>",
  shoppingcart: "<ellipse cx=\"50\" cy=\"94\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><circle cx=\"34\" cy=\"84\" r=\"7\" fill=\"#514168\"/><circle cx=\"70\" cy=\"84\" r=\"7\" fill=\"#514168\"/><circle cx=\"34\" cy=\"84\" r=\"3\" fill=\"#FFE066\"/><circle cx=\"70\" cy=\"84\" r=\"3\" fill=\"#FFE066\"/><path d=\"M12 24h10l12 46h46l8-34H26\" fill=\"#DCF3FF\" opacity=\".45\"/><path d=\"M12 24h10l12 46h46l8-34H26\" fill=\"none\" stroke=\"#514168\" stroke-width=\"4.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M36 37v33M52 37v33M68 37v33M31 53h51\" stroke=\"#7CC4F8\" stroke-width=\"2.8\"/>",
  racecar: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M8 70l6-14h18l14-14h24l18 14 6 6v8z\" fill=\"#FF7A7A\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M10 48h12l-6 10\" stroke=\"#514168\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M20 62h64\" stroke=\"#FFE58F\" stroke-width=\"5\"/><circle cx=\"28\" cy=\"74\" r=\"10\" fill=\"#514168\"/><circle cx=\"74\" cy=\"74\" r=\"10\" fill=\"#514168\"/><circle cx=\"28\" cy=\"74\" r=\"4\" fill=\"#FFE58F\"/><circle cx=\"74\" cy=\"74\" r=\"4\" fill=\"#FFE58F\"/>",
  schoolbus: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"10\" y=\"28\" width=\"80\" height=\"48\" rx=\"10\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"18\" y=\"36\" width=\"14\" height=\"16\" rx=\"3\" fill=\"#D7EEFC\" stroke=\"#514168\" stroke-width=\"2.4\"/><rect x=\"38\" y=\"36\" width=\"14\" height=\"16\" rx=\"3\" fill=\"#D7EEFC\" stroke=\"#514168\" stroke-width=\"2.4\"/><rect x=\"58\" y=\"36\" width=\"14\" height=\"16\" rx=\"3\" fill=\"#D7EEFC\" stroke=\"#514168\" stroke-width=\"2.4\"/><path d=\"M10 60h80\" stroke=\"#514168\" stroke-width=\"3.4\"/><circle cx=\"28\" cy=\"78\" r=\"9.5\" fill=\"#514168\"/><circle cx=\"72\" cy=\"78\" r=\"9.5\" fill=\"#514168\"/><circle cx=\"28\" cy=\"78\" r=\"4\" fill=\"#FFFFFF\"/><circle cx=\"72\" cy=\"78\" r=\"4\" fill=\"#FFFFFF\"/>",
  firetruck: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"12\" y=\"40\" width=\"52\" height=\"36\" rx=\"6\" fill=\"#FF7A7A\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M64 44h16l10 14v18H64z\" fill=\"#FF9F9F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M18 32h40M24 26v12M38 26v12M52 26v12\" stroke=\"#FFE58F\" stroke-width=\"4\" stroke-linecap=\"round\"/><rect x=\"70\" y=\"36\" width=\"8\" height=\"8\" rx=\"3\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"2\"/><circle cx=\"28\" cy=\"78\" r=\"9.5\" fill=\"#514168\"/><circle cx=\"74\" cy=\"78\" r=\"9.5\" fill=\"#514168\"/><circle cx=\"28\" cy=\"78\" r=\"4\" fill=\"#FFFFFF\"/><circle cx=\"74\" cy=\"78\" r=\"4\" fill=\"#FFFFFF\"/>",
  ambulance: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"12\" y=\"32\" width=\"52\" height=\"44\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M64 42h16l10 16v18H64z\" fill=\"#D7EEFC\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M38 42v20M28 52h20\" stroke=\"#FF7A7A\" stroke-width=\"7\" stroke-linecap=\"round\"/><rect x=\"64\" y=\"24\" width=\"12\" height=\"8\" rx=\"3\" fill=\"#FF7A7A\" stroke=\"#514168\" stroke-width=\"2\"/><circle cx=\"28\" cy=\"78\" r=\"9.5\" fill=\"#514168\"/><circle cx=\"74\" cy=\"78\" r=\"9.5\" fill=\"#514168\"/><circle cx=\"28\" cy=\"78\" r=\"4\" fill=\"#A9D9FA\"/><circle cx=\"74\" cy=\"78\" r=\"4\" fill=\"#A9D9FA\"/>",
  bulldozer: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M12 42h40l8 26H12z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"52\" y=\"34\" width=\"24\" height=\"34\" rx=\"5\" fill=\"#FFB35C\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"56\" y=\"40\" width=\"16\" height=\"14\" rx=\"3\" fill=\"#D7EEFC\" stroke=\"#514168\" stroke-width=\"2.2\"/><path d=\"M76 52h10l6 18H76z\" fill=\"#C7C1DA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"28\" cy=\"74\" r=\"10\" fill=\"#514168\"/><circle cx=\"68\" cy=\"74\" r=\"10\" fill=\"#514168\"/>",
  tractor: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"50\" y=\"28\" width=\"24\" height=\"36\" rx=\"5\" fill=\"#A7E8C6\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"20\" y=\"44\" width=\"32\" height=\"22\" rx=\"5\" fill=\"#7ED4A8\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"55\" y=\"34\" width=\"14\" height=\"14\" rx=\"2\" fill=\"#D7EEFC\" stroke=\"#514168\" stroke-width=\"2.2\"/><rect x=\"26\" y=\"30\" width=\"6\" height=\"14\" rx=\"2\" fill=\"#514168\"/><circle cx=\"66\" cy=\"70\" r=\"18\" fill=\"#514168\"/><circle cx=\"66\" cy=\"70\" r=\"8\" fill=\"#FFE58F\"/><circle cx=\"26\" cy=\"76\" r=\"11\" fill=\"#514168\"/><circle cx=\"26\" cy=\"76\" r=\"4.5\" fill=\"#FFE58F\"/>",
  submarine: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M50 38V22h10\" fill=\"none\" stroke=\"#514168\" stroke-width=\"6\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"58\" rx=\"38\" ry=\"20\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"34\" cy=\"58\" r=\"6.5\" fill=\"#D7EEFC\" stroke=\"#514168\" stroke-width=\"2.4\"/><circle cx=\"54\" cy=\"58\" r=\"6.5\" fill=\"#D7EEFC\" stroke=\"#514168\" stroke-width=\"2.4\"/><circle cx=\"72\" cy=\"58\" r=\"5\" fill=\"#D7EEFC\" stroke=\"#514168\" stroke-width=\"2.2\"/>",
  astronaut: "<ellipse cx=\"50\" cy=\"95\" rx=\"28\" ry=\"3.8\" fill=\"#514168\" opacity=\".14\"/><rect x=\"26\" y=\"46\" width=\"48\" height=\"28\" rx=\"9\" fill=\"#DCE6F5\" stroke=\"#514168\" stroke-width=\"2.5\"/><rect x=\"35\" y=\"70\" width=\"12\" height=\"18\" rx=\"5\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.4\"/><rect x=\"53\" y=\"70\" width=\"12\" height=\"18\" rx=\"5\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.4\"/><rect x=\"33\" y=\"83\" width=\"15\" height=\"8\" rx=\"4\" fill=\"#FF9F68\" stroke=\"#514168\" stroke-width=\"2.2\"/><rect x=\"52\" y=\"83\" width=\"15\" height=\"8\" rx=\"4\" fill=\"#FF9F68\" stroke=\"#514168\" stroke-width=\"2.2\"/><path d=\"M33 53Q22 48 20 37\" fill=\"none\" stroke=\"#514168\" stroke-width=\"11\" stroke-linecap=\"round\"/><path d=\"M33 53Q22 48 20 37\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"6.2\" stroke-linecap=\"round\"/><circle cx=\"19.5\" cy=\"36\" r=\"5\" fill=\"#FF9F68\" stroke=\"#514168\" stroke-width=\"2.2\"/><path d=\"M67 53Q77 56 76 66\" fill=\"none\" stroke=\"#514168\" stroke-width=\"11\" stroke-linecap=\"round\"/><path d=\"M67 53Q77 56 76 66\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"6.2\" stroke-linecap=\"round\"/><circle cx=\"75.5\" cy=\"67\" r=\"5\" fill=\"#FF9F68\" stroke=\"#514168\" stroke-width=\"2.2\"/><rect x=\"33\" y=\"45\" width=\"34\" height=\"29\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.5\"/><rect x=\"41\" y=\"53\" width=\"18\" height=\"12\" rx=\"3\" fill=\"#EEF4FF\" stroke=\"#514168\" stroke-width=\"2\"/><circle cx=\"45.5\" cy=\"59\" r=\"2.2\" fill=\"#FF7A7A\"/><circle cx=\"50\" cy=\"59\" r=\"2.2\" fill=\"#FFE066\"/><circle cx=\"54.5\" cy=\"59\" r=\"2.2\" fill=\"#7ED4A8\"/><circle cx=\"50\" cy=\"29\" r=\"20.5\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.5\"/><path d=\"M67 18l3-7\" stroke=\"#514168\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"70.5\" cy=\"10\" r=\"3\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"1.6\"/><ellipse cx=\"50\" cy=\"29.5\" rx=\"14.5\" ry=\"12\" fill=\"#8CD0FA\" stroke=\"#514168\" stroke-width=\"2.3\"/><circle cx=\"44.5\" cy=\"29\" r=\"2.1\" fill=\"#514168\"/><circle cx=\"55.5\" cy=\"29\" r=\"2.1\" fill=\"#514168\"/><circle cx=\"43.8\" cy=\"28.2\" r=\".8\" fill=\"#FFFFFF\"/><circle cx=\"54.8\" cy=\"28.2\" r=\".8\" fill=\"#FFFFFF\"/><path d=\"M46.5 34q3.5 2.8 7 0\" fill=\"none\" stroke=\"#514168\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><path d=\"M39 22.5q5-4 11-3\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.8\" stroke-linecap=\"round\" opacity=\".85\"/><path d=\"M84 18l1.2 2.8l2.8 1.2l-2.8 1.2l-1.2 2.8l-1.2-2.8l-2.8-1.2l2.8-1.2z\" fill=\"#FFE066\"/>",
  ufo: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M32 48a18 18 0 0 1 36 0z\" fill=\"#D7EEFC\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"56\" rx=\"40\" ry=\"16\" fill=\"#DCC6F5\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"28\" cy=\"58\" r=\"4.5\" fill=\"#FFE58F\"/><circle cx=\"50\" cy=\"61\" r=\"4.5\" fill=\"#FF8CB8\"/><circle cx=\"72\" cy=\"58\" r=\"4.5\" fill=\"#A7E8C6\"/>",
  bubbles: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"24\" y=\"42\" width=\"38\" height=\"48\" rx=\"10\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"28\" y=\"30\" width=\"30\" height=\"12\" rx=\"4\" fill=\"#FF8CB8\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"72\" cy=\"24\" r=\"10\" fill=\"#E8F6FF\" stroke=\"#89C4E8\" stroke-width=\"2.6\"/><circle cx=\"56\" cy=\"14\" r=\"6\" fill=\"#E8F6FF\" stroke=\"#89C4E8\" stroke-width=\"2.4\"/><circle cx=\"80\" cy=\"46\" r=\"7\" fill=\"#F8B9D5\" stroke=\"#FF8CB8\" stroke-width=\"2.2\" opacity=\".8\"/>",
  coloringbook: "<ellipse cx=\"50\" cy=\"92\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"10\" y=\"21\" width=\"80\" height=\"62\" rx=\"7\" fill=\"#CEB2F5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"14\" y=\"25\" width=\"72\" height=\"54\" rx=\"5\" fill=\"#EFEAF5\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 26C38 22 25 22 15 26v49c10-4 23-4 35 0z\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 26c12-4 25-4 35 0v49c-10-4-23-4-35 0z\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M22 50a11 11 0 0 1 22 0\" fill=\"none\" stroke=\"#FF8CC2\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><path d=\"M26 50a7 7 0 0 1 14 0\" fill=\"none\" stroke=\"#FFE066\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><path d=\"M30 50a3 3 0 0 1 6 0\" fill=\"none\" stroke=\"#7CC4F8\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"24\" cy=\"36\" r=\"4\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"1.5\"/><path d=\"M22 61h20\" stroke=\"#7DE0B8\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"67\" cy=\"40\" r=\"3.6\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"1.4\"/><circle cx=\"61\" cy=\"45\" r=\"3.6\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"1.4\"/><circle cx=\"73\" cy=\"45\" r=\"3.6\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"1.4\"/><circle cx=\"64\" cy=\"51\" r=\"3.6\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"1.4\"/><circle cx=\"70\" cy=\"51\" r=\"3.6\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"1.4\"/><circle cx=\"67\" cy=\"46\" r=\"3.5\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"1.4\"/><line x1=\"67\" y1=\"54\" x2=\"67\" y2=\"65\" stroke=\"#7DE0B8\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><g transform=\"rotate(-14 73 79)\"><rect x=\"57\" y=\"75\" width=\"26\" height=\"8\" rx=\"3\" fill=\"#FF8CC2\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M83 76l7 3l-7 3z\" fill=\"#FF8CC2\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><line x1=\"63\" y1=\"76\" x2=\"63\" y2=\"82\" stroke=\"#514168\" stroke-width=\"1.5\"/></g>",
  origami: "<ellipse cx=\"50\" cy=\"92\" rx=\"32\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M12 52l38-32l38 32l-38 28z\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 20l38 32H50z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M12 52h38l-16 20z\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 20v60M12 52h76\" stroke=\"#514168\" stroke-width=\"2\" stroke-dasharray=\"3 2\"/>",
  musicbox: "<ellipse cx=\"50\" cy=\"94\" rx=\"34\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M40 24v-11l11-3v11\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"37.5\" cy=\"24.5\" r=\"3\" fill=\"#CEB2F5\" stroke=\"#514168\" stroke-width=\"1.8\"/><circle cx=\"48.5\" cy=\"21.5\" r=\"3\" fill=\"#FF8CC2\" stroke=\"#514168\" stroke-width=\"1.8\"/><path d=\"M65 18l1.6 3.4l3.6.6l-2.6 2.5l.6 3.6l-3.2-1.7l-3.2 1.7l.6-3.6l-2.6-2.5l3.6-.6z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"1.3\"/><line x1=\"78\" y1=\"68\" x2=\"86\" y2=\"68\" stroke=\"#514168\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"88\" cy=\"64\" r=\"3.6\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"88\" cy=\"72\" r=\"3.6\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M20 50l7-18h46l7 18z\" fill=\"#FFAED2\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M25 48l5-13h40l5 13z\" fill=\"#FFF3C2\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"41.5\" rx=\"9\" ry=\"4.8\" fill=\"#DCF3FF\" stroke=\"#FF8CC2\" stroke-width=\"1.8\"/><rect x=\"24\" y=\"84\" width=\"10\" height=\"6\" rx=\"3\" fill=\"#E889B3\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"66\" y=\"84\" width=\"10\" height=\"6\" rx=\"3\" fill=\"#E889B3\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"18\" y=\"49\" width=\"64\" height=\"37\" rx=\"8\" fill=\"#FFBEDB\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"19.5\" y=\"54\" width=\"61\" height=\"5\" fill=\"#FFF0F7\" opacity=\".8\"/><rect x=\"44\" y=\"47\" width=\"12\" height=\"8\" rx=\"3\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"51\" r=\"1.6\" fill=\"#514168\"/><circle cx=\"32\" cy=\"70\" r=\"2.2\" fill=\"#FFFFFF\" opacity=\".9\"/><circle cx=\"68\" cy=\"70\" r=\"2.2\" fill=\"#FFFFFF\" opacity=\".9\"/><path d=\"M50 66c-3-4-9-1-6 4c2.5 3.5 6 6 6 6s3.5-2.5 6-6c3-5-3-8-6-4z\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  snowsled: "<ellipse cx=\"50\" cy=\"86\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M12 68h74q8 0 6-14\" fill=\"none\" stroke=\"#514168\" stroke-width=\"7.5\" stroke-linecap=\"round\"/><path d=\"M12 68h74q8 0 6-14\" fill=\"none\" stroke=\"#C7D2E0\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M28 56v12M68 56v12\" stroke=\"#514168\" stroke-width=\"5\"/><rect x=\"14\" y=\"45\" width=\"66\" height=\"12\" rx=\"6\" fill=\"#FF8DA1\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M24 49h46\" stroke=\"#FFE066\" stroke-width=\"2.6\" stroke-linecap=\"round\"/>",
  trampoline: "<ellipse cx=\"50\" cy=\"93\" rx=\"40\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M18 58v26M50 67v21M82 58v26\" stroke=\"#514168\" stroke-width=\"5.5\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"52\" rx=\"40\" ry=\"18\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"52\" rx=\"28\" ry=\"11.5\" fill=\"#514168\"/><ellipse cx=\"50\" cy=\"52\" rx=\"18\" ry=\"6.5\" fill=\"none\" stroke=\"#8AE0B5\" stroke-width=\"2\" stroke-dasharray=\"4 4\"/><path d=\"M18 45q10-8 22-9\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".75\"/>",
  marbles: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><circle cx=\"34\" cy=\"60\" r=\"18\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M26 52q10 12 16 14\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"64\" cy=\"52\" r=\"18\" fill=\"#FF8CB8\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M56 44q10 12 16 14\" stroke=\"#FFE58F\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"74\" r=\"16\" fill=\"#A7E8C6\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M44 68q8 8 12 10\" stroke=\"#FFFFFF\" stroke-width=\"3.6\" stroke-linecap=\"round\"/>",
  slapbracelet: "<ellipse cx=\"50\" cy=\"80\" rx=\"34\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><ellipse cx=\"50\" cy=\"54\" rx=\"35\" ry=\"20\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"49\" rx=\"24\" ry=\"12\" fill=\"#FAF8F5\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M22 57h14M64 57h14\" stroke=\"#FF8CC2\" stroke-width=\"4\" stroke-linecap=\"round\"/>",
  nightlight: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"34\" y=\"70\" width=\"32\" height=\"18\" rx=\"6\" fill=\"#C7C1DA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 14l9 18 20 3-14 14 3 20-18-10-18 10 3-20-14-14 20-3z\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"44\" cy=\"46\" r=\"2.2\" fill=\"#514168\"/><circle cx=\"56\" cy=\"46\" r=\"2.2\" fill=\"#514168\"/>",
  windchime: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M24 26h52\" stroke=\"#D9A066\" stroke-width=\"8\" stroke-linecap=\"round\"/><path d=\"M50 10v16\" stroke=\"#514168\" stroke-width=\"4\"/><rect x=\"26\" y=\"28\" width=\"8\" height=\"38\" rx=\"4\" fill=\"#FF9F9F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"40\" y=\"28\" width=\"8\" height=\"50\" rx=\"4\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"54\" y=\"28\" width=\"8\" height=\"44\" rx=\"4\" fill=\"#A7E8C6\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"68\" y=\"28\" width=\"8\" height=\"32\" rx=\"4\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  racetrack: "<ellipse cx=\"50\" cy=\"92\" rx=\"40\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><ellipse cx=\"50\" cy=\"50\" rx=\"36\" ry=\"29\" fill=\"none\" stroke=\"#514168\" stroke-width=\"15\"/><ellipse cx=\"50\" cy=\"50\" rx=\"36\" ry=\"29\" fill=\"none\" stroke=\"#FFB35C\" stroke-width=\"8\"/><ellipse cx=\"50\" cy=\"50\" rx=\"36\" ry=\"29\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2\" stroke-dasharray=\"6 6\"/><rect x=\"12\" y=\"74\" width=\"76\" height=\"12\" rx=\"5\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M46 74h8v12h-8z\" fill=\"#FFFFFF\"/><path d=\"M46 74h4v6h-4zM50 80h4v6h-4z\" fill=\"#514168\"/>",
  apron: "<ellipse cx=\"50\" cy=\"94\" rx=\"30\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M36 28V16a14 14 0 0 1 28 0v12\" fill=\"none\" stroke=\"#514168\" stroke-width=\"4.5\"/><path d=\"M28 28h44l9 60H19z\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"34\" y=\"54\" width=\"32\" height=\"22\" rx=\"6\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M24 54L12 48M76 54l12-6\" stroke=\"#514168\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>",
  placemat: "<ellipse cx=\"50\" cy=\"86\" rx=\"40\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"10\" y=\"24\" width=\"80\" height=\"56\" rx=\"10\" fill=\"#FFE570\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"18\" y=\"32\" width=\"64\" height=\"40\" rx=\"6\" fill=\"#FFF7D6\" stroke=\"#F2C84B\" stroke-width=\"2.2\" stroke-dasharray=\"4 3\"/><path d=\"M10 38h80M10 66h80\" stroke=\"#F6B94E\" stroke-width=\"2.4\" opacity=\".6\"/>",
  cuttingboard: "<ellipse cx=\"50\" cy=\"88\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"12\" y=\"24\" width=\"62\" height=\"58\" rx=\"10\" fill=\"#E8B87A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"70\" y=\"42\" width=\"18\" height=\"22\" rx=\"8\" fill=\"#E8B87A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"79\" cy=\"53\" r=\"3.6\" fill=\"#FAF8F5\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M22 36h40M22 48h30M22 68h42\" stroke=\"#C99259\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>",
  vacuum: "<ellipse cx=\"50\" cy=\"93\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M9 81h6M12 75h5\" stroke=\"#A9D9FA\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><g transform=\"rotate(14 62 76)\"><path d=\"M72 42c11 4 11 20 0 26\" fill=\"none\" stroke=\"#514168\" stroke-width=\"5.8\" stroke-linecap=\"round\"/><path d=\"M72 42c11 4 11 20 0 26\" fill=\"none\" stroke=\"#DCE5F0\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><rect x=\"59\" y=\"18\" width=\"6\" height=\"58\" rx=\"3\" fill=\"#DCE5F0\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M55 20v-8a7 7 0 0 1 14 0v8\" fill=\"none\" stroke=\"#514168\" stroke-width=\"8\" stroke-linecap=\"round\"/><path d=\"M55 20v-8a7 7 0 0 1 14 0v8\" fill=\"none\" stroke=\"#FF8CC2\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><rect x=\"50\" y=\"34\" width=\"24\" height=\"36\" rx=\"10\" fill=\"#CEB2F5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"50\" y=\"34\" width=\"24\" height=\"7\" rx=\"3.5\" fill=\"#B591EB\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"50\" y=\"63\" width=\"24\" height=\"7\" rx=\"3.5\" fill=\"#B591EB\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"55\" y=\"45\" width=\"14\" height=\"14\" rx=\"5\" fill=\"#EBF7FF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M58 48v7\" stroke=\"#FFFFFF\" stroke-width=\"2.2\" stroke-linecap=\"round\"/></g><path d=\"M18 82c0-7 8-12 20-12h24c6 0 10 4 10 10v6a2 2 0 0 1-2 2H20a2 2 0 0 1-2-2z\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"20\" y=\"83\" width=\"50\" height=\"3.5\" rx=\"1.7\" fill=\"#E37BA8\"/><circle cx=\"29\" cy=\"79\" r=\"3.2\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"1.5\"/><path d=\"M36 74h18\" stroke=\"#FFFFFF\" stroke-width=\"2.6\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"64\" cy=\"80\" r=\"9.5\" fill=\"#514168\"/><circle cx=\"64\" cy=\"80\" r=\"4.5\" fill=\"#E3DEEE\"/>",
  mailbox: "<ellipse cx=\"50\" cy=\"94\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"46\" y=\"56\" width=\"8\" height=\"36\" rx=\"2\" fill=\"#D9A066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M22 58V40a16 16 0 0 1 16-16h24a16 16 0 0 1 16 16v18z\" fill=\"#A9D9FA\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M22 58V40a16 16 0 0 1 16-16h8v34z\" fill=\"#7FB7EE\" opacity=\".4\"/><path d=\"M22 58V40a16 16 0 0 1 16-16h24a16 16 0 0 1 16 16v18z\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M22 58h20V40a10 10 0 0 0-20 0z\" fill=\"#89C9F5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"32\" cy=\"48\" r=\"2.6\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"1.6\"/><line x1=\"60\" y1=\"42\" x2=\"60\" y2=\"14\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M60 14h16v9H60z\" fill=\"#FF9F9F\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M40 30h16\" stroke=\"#FFFFFF\" stroke-width=\"2.5\" stroke-linecap=\"round\" opacity=\".75\"/><rect x=\"27\" y=\"42\" width=\"12\" height=\"8\" rx=\"1\" fill=\"#FFFDF7\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" transform=\"rotate(-12 33 46)\"/><path d=\"M28 43l5 3 5-2\" fill=\"none\" stroke=\"#FF8CB8\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>",
  birdhouse: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M18 44L50 16l32 28z\" fill=\"#FF9F9F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"26\" y=\"44\" width=\"48\" height=\"44\" rx=\"4\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"60\" r=\"10\" fill=\"#514168\"/><rect x=\"44\" y=\"73\" width=\"12\" height=\"5\" rx=\"2.5\" fill=\"#D9A066\" stroke=\"#514168\" stroke-width=\"2\"/>",
  bugjar: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><rect x=\"30\" y=\"16\" width=\"40\" height=\"12\" rx=\"4\" fill=\"#A7E8C6\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"24\" y=\"28\" width=\"52\" height=\"60\" rx=\"14\" fill=\"#E8F6FF\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"42\" cy=\"56\" rx=\"8\" ry=\"6\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"2\"/><ellipse cx=\"58\" cy=\"56\" rx=\"8\" ry=\"6\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"2\"/><path d=\"M50 48v16\" stroke=\"#514168\" stroke-width=\"3\" stroke-linecap=\"round\"/>",
  butterflynet: "<ellipse cx=\"50\" cy=\"94\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M22 86l34-40\" stroke=\"#514168\" stroke-width=\"10\" stroke-linecap=\"round\"/><path d=\"M22 86l34-40\" stroke=\"#D9A066\" stroke-width=\"5\" stroke-linecap=\"round\"/><ellipse cx=\"64\" cy=\"34\" rx=\"24\" ry=\"18\" transform=\"rotate(-35 64 34)\" fill=\"#DCF3FF\" opacity=\".82\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M48 34l30 10M56 22l22 14M64 16l-6 30\" stroke=\"#7CC4F8\" stroke-width=\"2\"/>",
  lantern: "<ellipse cx=\"50\" cy=\"96\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".15\"/><path d=\"M36 22q14-16 28 0\" fill=\"none\" stroke=\"#514168\" stroke-width=\"5\" stroke-linecap=\"round\"/><rect x=\"28\" y=\"22\" width=\"44\" height=\"12\" rx=\"4\" fill=\"#FF9F9F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"30\" y=\"34\" width=\"40\" height=\"40\" rx=\"6\" fill=\"#FFE58F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"26\" y=\"74\" width=\"48\" height=\"12\" rx=\"4\" fill=\"#FF9F9F\" stroke=\"#514168\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  sleepingbag: "<ellipse cx=\"50\" cy=\"84\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"14\" y=\"28\" width=\"72\" height=\"44\" rx=\"20\" fill=\"#8AE0B5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"30\" cy=\"50\" rx=\"12\" ry=\"22\" fill=\"#DDF8EB\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M26 50a6 10 0 1 1 8 0\" fill=\"none\" stroke=\"#59C498\" stroke-width=\"2.4\"/><path d=\"M54 28v44M70 28v44\" stroke=\"#59C498\" stroke-width=\"3\"/><path d=\"M18 38l16-8\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".6\"/>",
  bib: "<ellipse cx=\"50\" cy=\"94\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M34 16q16-8 32 0q18 22 14 54q-2 22-30 22t-30-22q-4-32 14-54z\" fill=\"#FFB3D6\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"24\" r=\"11\" fill=\"#FAF8F5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M24 60q26 10 52 0v12q-26 12-52 0z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"70\" r=\"4\" fill=\"#FF7EB8\"/>",
  pacifier: "<ellipse cx=\"50\" cy=\"90\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><circle cx=\"50\" cy=\"68\" r=\"16\" fill=\"none\" stroke=\"#514168\" stroke-width=\"8\"/><circle cx=\"50\" cy=\"68\" r=\"16\" fill=\"none\" stroke=\"#7CC4F8\" stroke-width=\"3.6\"/><path d=\"M40 34q0-18 10-18t10 18z\" fill=\"#FFF3B0\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"46\" rx=\"28\" ry=\"13\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"46\" r=\"9\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  sippycup: "<ellipse cx=\"50\" cy=\"94\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M24 48q-14 0-14 14t14 14M76 48q14 0 14 14t-14 14\" fill=\"none\" stroke=\"#514168\" stroke-width=\"9\" stroke-linecap=\"round\"/><path d=\"M24 48q-14 0-14 14t14 14M76 48q14 0 14 14t-14 14\" fill=\"none\" stroke=\"#7CC4F8\" stroke-width=\"4.2\" stroke-linecap=\"round\"/><path d=\"M26 36h48l-4 48q-1 7-8 7H38q-7 0-8-7z\" fill=\"#DCF3FF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M28 54h44l-3 28q-1 5-6 5H37q-5 0-6-5z\" fill=\"#FFE066\" opacity=\".7\"/><path d=\"M24 36q0-14 26-14t26 14z\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"44\" y=\"13\" width=\"12\" height=\"10\" rx=\"4\" fill=\"#FF7EB8\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  rattle: "<ellipse cx=\"50\" cy=\"94\" rx=\"26\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M28 82l26-26\" stroke=\"#514168\" stroke-width=\"14\" stroke-linecap=\"round\"/><path d=\"M28 82l26-26\" stroke=\"#7CC4F8\" stroke-width=\"8\" stroke-linecap=\"round\"/><circle cx=\"64\" cy=\"36\" r=\"22\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M46 28q18 16 34 6\" fill=\"none\" stroke=\"#FF8CC2\" stroke-width=\"6\" stroke-linecap=\"round\"/><circle cx=\"58\" cy=\"24\" r=\"3\" fill=\"#FFFFFF\"/><circle cx=\"72\" cy=\"46\" r=\"3\" fill=\"#FFFFFF\"/>",
  highchair: "<ellipse cx=\"50\" cy=\"94\" rx=\"32\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M32 56L24 92M68 56l8 36M28 76h44\" stroke=\"#514168\" stroke-width=\"5\" stroke-linecap=\"round\"/><rect x=\"30\" y=\"16\" width=\"40\" height=\"34\" rx=\"10\" fill=\"#CEB2F5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"24\" y=\"46\" width=\"52\" height=\"10\" rx=\"5\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"20\" y=\"38\" width=\"60\" height=\"8\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  crib: "<ellipse cx=\"50\" cy=\"94\" rx=\"42\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"12\" y=\"24\" width=\"10\" height=\"68\" rx=\"4\" fill=\"#E8B87A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"78\" y=\"24\" width=\"10\" height=\"68\" rx=\"4\" fill=\"#E8B87A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"22\" y=\"38\" width=\"56\" height=\"38\" fill=\"#FFF9EF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M34 38v38M46 38v38M58 38v38M68 38v38\" stroke=\"#E8B87A\" stroke-width=\"4\"/><rect x=\"20\" y=\"64\" width=\"60\" height=\"14\" rx=\"3\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"20\" y=\"34\" width=\"60\" height=\"7\" rx=\"3\" fill=\"#F4CFA0\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  rockinghorse: "<ellipse cx=\"50\" cy=\"94\" rx=\"40\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M12 78q38 20 76 0\" fill=\"none\" stroke=\"#514168\" stroke-width=\"8\" stroke-linecap=\"round\"/><path d=\"M12 78q38 20 76 0\" fill=\"none\" stroke=\"#E8B87A\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M34 78l4-18M64 78l-4-18\" stroke=\"#514168\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M24 52q0-10 18-10h16l10-20q10-4 14 8l-8 14q4 14-8 18H36q-12 0-12-10z\" fill=\"#F4CFA0\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M62 24q-6 8-2 16\" stroke=\"#FF8CC2\" stroke-width=\"4.5\" stroke-linecap=\"round\"/><circle cx=\"72\" cy=\"30\" r=\"2.2\" fill=\"#514168\"/><rect x=\"40\" y=\"42\" width=\"18\" height=\"10\" rx=\"4\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  shapebox: "<ellipse cx=\"50\" cy=\"94\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"18\" y=\"34\" width=\"64\" height=\"54\" rx=\"8\" fill=\"#F4CFA0\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"14\" y=\"24\" width=\"72\" height=\"12\" rx=\"5\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"34\" cy=\"60\" r=\"9\" fill=\"#FF7EB8\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polygon points=\"56,50 66,70 46,70\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"66\" y=\"49\" width=\"11\" height=\"11\" rx=\"2\" fill=\"#8AE0B5\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  stackingcups: "<ellipse cx=\"50\" cy=\"94\" rx=\"32\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M22 72h56l-5 18H27z\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M28 54h44l-4 18H32z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M34 36h32l-3 18H37z\" fill=\"#8AE0B5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M40 18h20l-2 18H42z\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"45\" r=\"2.2\" fill=\"#FFFFFF\"/><circle cx=\"50\" cy=\"63\" r=\"2.4\" fill=\"#FFFFFF\"/>",
  woodenrainbow: "<ellipse cx=\"50\" cy=\"86\" rx=\"42\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M12 80a38 38 0 0 1 76 0\" fill=\"none\" stroke=\"#514168\" stroke-width=\"14\" stroke-linecap=\"round\"/><path d=\"M12 80a38 38 0 0 1 76 0\" fill=\"none\" stroke=\"#FF8DA1\" stroke-width=\"9\" stroke-linecap=\"round\"/><path d=\"M23 80a27 27 0 0 1 54 0\" fill=\"none\" stroke=\"#514168\" stroke-width=\"13\" stroke-linecap=\"round\"/><path d=\"M23 80a27 27 0 0 1 54 0\" fill=\"none\" stroke=\"#FFE066\" stroke-width=\"8\" stroke-linecap=\"round\"/><path d=\"M34 80a16 16 0 0 1 32 0\" fill=\"none\" stroke=\"#514168\" stroke-width=\"12\" stroke-linecap=\"round\"/><path d=\"M34 80a16 16 0 0 1 32 0\" fill=\"none\" stroke=\"#8AE0B5\" stroke-width=\"7\" stroke-linecap=\"round\"/>",
  beadmaze: "<ellipse cx=\"50\" cy=\"92\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M22 72c0-54 56-54 56 0\" fill=\"none\" stroke=\"#514168\" stroke-width=\"4\"/><path d=\"M34 72c0-34 32-34 32 0\" fill=\"none\" stroke=\"#7CC4F8\" stroke-width=\"3.6\"/><circle cx=\"32\" cy=\"40\" r=\"6\" fill=\"#FF7EB8\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"66\" cy=\"36\" r=\"6\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"47\" r=\"6\" fill=\"#8AE0B5\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"14\" y=\"70\" width=\"72\" height=\"18\" rx=\"6\" fill=\"#E8B87A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  woodenwagon: "<ellipse cx=\"50\" cy=\"94\" rx=\"40\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M16 54L6 30\" stroke=\"#514168\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"6\" cy=\"30\" r=\"4\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M18 46h64l-6 28H24z\" fill=\"#FF8DA1\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"16\" y=\"42\" width=\"68\" height=\"7\" rx=\"3\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"30\" cy=\"80\" r=\"11\" fill=\"#514168\"/><circle cx=\"70\" cy=\"80\" r=\"11\" fill=\"#514168\"/><circle cx=\"30\" cy=\"80\" r=\"4.5\" fill=\"#FFFFFF\"/><circle cx=\"70\" cy=\"80\" r=\"4.5\" fill=\"#FFFFFF\"/>",
  tricycle: "<ellipse cx=\"50\" cy=\"92\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><circle cx=\"24\" cy=\"72\" r=\"14\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"4\"/><circle cx=\"24\" cy=\"72\" r=\"4.5\" fill=\"#FFE066\"/><circle cx=\"73\" cy=\"68\" r=\"18\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"4\"/><circle cx=\"73\" cy=\"68\" r=\"5.5\" fill=\"#FFE066\"/><path d=\"M24 72h22l21-24\" fill=\"none\" stroke=\"#FF8CB8\" stroke-width=\"6.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M40 72l-4-24M73 68l-9-38h-12\" fill=\"none\" stroke=\"#514168\" stroke-width=\"4.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"26\" y=\"42\" width=\"18\" height=\"8\" rx=\"4\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.2\"/><rect x=\"46\" y=\"26\" width=\"11\" height=\"6\" rx=\"3\" fill=\"#FF8CC2\" stroke=\"#514168\" stroke-width=\"1.8\"/><path d=\"M73 68l-6 10\" fill=\"none\" stroke=\"#514168\" stroke-width=\"3\" stroke-linecap=\"round\"/><rect x=\"61\" y=\"76\" width=\"10\" height=\"4.5\" rx=\"2\" fill=\"#8AE0B5\" stroke=\"#514168\" stroke-width=\"1.6\"/><circle cx=\"73\" cy=\"68\" r=\"2.5\" fill=\"#514168\"/>",
  sensorybottle: "<ellipse cx=\"50\" cy=\"94\" rx=\"22\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"38\" y=\"10\" width=\"24\" height=\"14\" rx=\"4\" fill=\"#CEB2F5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"30\" y=\"24\" width=\"40\" height=\"66\" rx=\"12\" fill=\"#DCF3FF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M30 48q10-6 20 0t20 0v30q0 12-12 12H42q-12 0-12-12z\" fill=\"#FFB3D6\" opacity=\".65\"/><circle cx=\"42\" cy=\"60\" r=\"3\" fill=\"#FFE066\"/><circle cx=\"58\" cy=\"72\" r=\"3.5\" fill=\"#FFFFFF\"/><circle cx=\"50\" cy=\"40\" r=\"2.8\" fill=\"#8AE0B5\"/>",
  busyboard: "<ellipse cx=\"50\" cy=\"92\" rx=\"40\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"14\" y=\"18\" width=\"72\" height=\"68\" rx=\"10\" fill=\"#F4CFA0\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"34\" cy=\"40\" r=\"10\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"54\" y=\"30\" width=\"22\" height=\"18\" rx=\"4\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M26 66h24\" stroke=\"#514168\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"40\" cy=\"66\" r=\"5\" fill=\"#FF7EB8\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"58\" y=\"58\" width=\"14\" height=\"18\" rx=\"3\" fill=\"#8AE0B5\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  activitycube: "<ellipse cx=\"50\" cy=\"94\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M30 32c0-20 40-20 40 0\" fill=\"none\" stroke=\"#514168\" stroke-width=\"3.6\"/><circle cx=\"40\" cy=\"20\" r=\"4.5\" fill=\"#FF7EB8\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"60\" cy=\"20\" r=\"4.5\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"20\" y=\"34\" width=\"60\" height=\"54\" rx=\"8\" fill=\"#CEB2F5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"38\" cy=\"52\" r=\"9\" fill=\"#8AE0B5\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"54\" y=\"44\" width=\"16\" height=\"16\" rx=\"3\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M28 74h44\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-dasharray=\"6 4\"/>",
  softbook: "<ellipse cx=\"50\" cy=\"92\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"18\" y=\"20\" width=\"64\" height=\"68\" rx=\"10\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M18 28h10M18 46h10M18 64h10\" stroke=\"#FF8CC2\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"54\" cy=\"50\" r=\"15\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"49\" cy=\"48\" r=\"2.2\" fill=\"#514168\"/><circle cx=\"59\" cy=\"48\" r=\"2.2\" fill=\"#514168\"/><path d=\"M49 54q5 4 10 0\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2\" stroke-linecap=\"round\"/>",
  playmat: "<ellipse cx=\"50\" cy=\"86\" rx=\"42\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"14\" y=\"26\" width=\"36\" height=\"28\" rx=\"5\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"50\" y=\"26\" width=\"36\" height=\"28\" rx=\"5\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"14\" y=\"54\" width=\"36\" height=\"28\" rx=\"5\" fill=\"#8AE0B5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"50\" y=\"54\" width=\"36\" height=\"28\" rx=\"5\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"32\" y=\"46\" text-anchor=\"middle\" font-family=\"Fredoka,sans-serif\" font-weight=\"700\" font-size=\"16\" fill=\"#FFFFFF\">A</text><text x=\"68\" y=\"46\" text-anchor=\"middle\" font-family=\"Fredoka,sans-serif\" font-weight=\"700\" font-size=\"16\" fill=\"#FFFFFF\">B</text><text x=\"32\" y=\"74\" text-anchor=\"middle\" font-family=\"Fredoka,sans-serif\" font-weight=\"700\" font-size=\"16\" fill=\"#FFFFFF\">C</text><text x=\"68\" y=\"74\" text-anchor=\"middle\" font-family=\"Fredoka,sans-serif\" font-weight=\"700\" font-size=\"16\" fill=\"#514168\">D</text>",
  nestingdolls: "<ellipse cx=\"50\" cy=\"92\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M40 44C32 48 29 63 32 82C33 87 37 89 42 89H58C63 89 67 87 68 82C71 63 68 48 60 44C64 38 64 25 58 20C54 16 46 16 42 20C36 25 36 38 40 44Z\" fill=\"#FF8DA1\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><circle cx=\"50\" cy=\"31\" r=\"9.5\" fill=\"#FAD6BE\" stroke=\"#514168\" stroke-width=\"2\"/><circle cx=\"46.8\" cy=\"31\" r=\"1.5\" fill=\"#514168\"/><circle cx=\"53.2\" cy=\"31\" r=\"1.5\" fill=\"#514168\"/><path d=\"M47.5 34.5q2.5 2 5 0\" fill=\"none\" stroke=\"#514168\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"67\" rx=\"11\" ry=\"12\" fill=\"#FFF7EE\" stroke=\"#514168\" stroke-width=\"2\"/><circle cx=\"50\" cy=\"67\" r=\"4.5\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"1.6\"/><path d=\"M69 57C64 60 62 71 64 84C65 88 68 89 71 89H83C86 89 89 88 90 84C92 71 90 60 85 57C88 52 88 43 83 39C80 37 74 37 71 39C66 43 66 52 69 57Z\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><circle cx=\"77\" cy=\"48\" r=\"6.8\" fill=\"#FAD6BE\" stroke=\"#514168\" stroke-width=\"1.8\"/><circle cx=\"74.6\" cy=\"48\" r=\"1.2\" fill=\"#514168\"/><circle cx=\"79.4\" cy=\"48\" r=\"1.2\" fill=\"#514168\"/><circle cx=\"77\" cy=\"73\" r=\"6\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"1.8\"/><path d=\"M17 65C13 67 12 75 13 85C14 88 16 89 18 89H28C30 89 32 88 33 85C34 75 33 67 29 65C31 61 31 54 27 51C25 49 21 49 19 51C15 54 15 61 17 65Z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><circle cx=\"23\" cy=\"58\" r=\"5\" fill=\"#FAD6BE\" stroke=\"#514168\" stroke-width=\"1.8\"/><circle cx=\"21.2\" cy=\"58\" r=\"1\" fill=\"#514168\"/><circle cx=\"24.8\" cy=\"58\" r=\"1\" fill=\"#514168\"/><circle cx=\"23\" cy=\"77\" r=\"4.2\" fill=\"#CEB2F5\" stroke=\"#514168\" stroke-width=\"1.6\"/>",
  pushwalker: "<ellipse cx=\"50\" cy=\"94\" rx=\"34\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M36 22L28 80M66 22l8 58M32 22h38\" stroke=\"#514168\" stroke-width=\"5\" stroke-linecap=\"round\"/><rect x=\"30\" y=\"42\" width=\"42\" height=\"32\" rx=\"6\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"42\" cy=\"58\" r=\"6\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"60\" cy=\"58\" r=\"6\" fill=\"#FF8CC2\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"28\" cy=\"83\" r=\"9\" fill=\"#514168\"/><circle cx=\"76\" cy=\"83\" r=\"9\" fill=\"#514168\"/><circle cx=\"28\" cy=\"83\" r=\"3.5\" fill=\"#FFE066\"/><circle cx=\"76\" cy=\"83\" r=\"3.5\" fill=\"#FFE066\"/>",
  flashcard: "<ellipse cx=\"50\" cy=\"94\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"18\" y=\"20\" width=\"54\" height=\"68\" rx=\"8\" fill=\"#FFF9EF\" transform=\"rotate(-7 45 54)\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"30\" y=\"18\" width=\"54\" height=\"68\" rx=\"8\" fill=\"#FFFFFF\" transform=\"rotate(6 57 52)\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"56\" y=\"60\" text-anchor=\"middle\" font-family=\"Fredoka,sans-serif\" font-weight=\"700\" font-size=\"30\" fill=\"#6D48C5\">A</text><path d=\"M40 72h32\" stroke=\"#FFE066\" stroke-width=\"4\" stroke-linecap=\"round\"/>",
  countingbears: "<ellipse cx=\"50\" cy=\"92\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><circle cx=\"20\" cy=\"46\" r=\"4\" fill=\"#FF8DA1\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"32\" cy=\"46\" r=\"4\" fill=\"#FF8DA1\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"26\" cy=\"74\" rx=\"11\" ry=\"13\" fill=\"#FF8DA1\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"26\" cy=\"54\" r=\"9.5\" fill=\"#FF8DA1\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"23\" cy=\"53\" r=\"1.4\" fill=\"#514168\"/><circle cx=\"29\" cy=\"53\" r=\"1.4\" fill=\"#514168\"/><circle cx=\"44\" cy=\"46\" r=\"4\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"56\" cy=\"46\" r=\"4\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"74\" rx=\"11\" ry=\"13\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"54\" r=\"9.5\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"47\" cy=\"53\" r=\"1.4\" fill=\"#514168\"/><circle cx=\"53\" cy=\"53\" r=\"1.4\" fill=\"#514168\"/><circle cx=\"68\" cy=\"46\" r=\"4\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"80\" cy=\"46\" r=\"4\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"74\" cy=\"74\" rx=\"11\" ry=\"13\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"74\" cy=\"54\" r=\"9.5\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"71\" cy=\"53\" r=\"1.4\" fill=\"#514168\"/><circle cx=\"77\" cy=\"53\" r=\"1.4\" fill=\"#514168\"/>",
  geoboard: "<ellipse cx=\"50\" cy=\"92\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"14\" y=\"16\" width=\"72\" height=\"70\" rx=\"8\" fill=\"#F4CFA0\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polygon points=\"30,32 70,32 50,72\" fill=\"none\" stroke=\"#FF7EB8\" stroke-width=\"4\" stroke-linejoin=\"round\"/><circle cx=\"30\" cy=\"32\" r=\"3.2\" fill=\"#514168\"/><circle cx=\"30\" cy=\"52\" r=\"3.2\" fill=\"#514168\"/><circle cx=\"30\" cy=\"72\" r=\"3.2\" fill=\"#514168\"/><circle cx=\"50\" cy=\"32\" r=\"3.2\" fill=\"#514168\"/><circle cx=\"50\" cy=\"52\" r=\"3.2\" fill=\"#514168\"/><circle cx=\"50\" cy=\"72\" r=\"3.2\" fill=\"#514168\"/><circle cx=\"70\" cy=\"32\" r=\"3.2\" fill=\"#514168\"/><circle cx=\"70\" cy=\"52\" r=\"3.2\" fill=\"#514168\"/><circle cx=\"70\" cy=\"72\" r=\"3.2\" fill=\"#514168\"/>",
  tenframe: "<ellipse cx=\"50\" cy=\"80\" rx=\"42\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"10\" y=\"30\" width=\"80\" height=\"40\" rx=\"5\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M10 50h80M26 30v40M42 30v40M58 30v40M74 30v40\" stroke=\"#514168\" stroke-width=\"2.4\"/><circle cx=\"18\" cy=\"40\" r=\"5.5\" fill=\"#FF8DA1\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"34\" cy=\"40\" r=\"5.5\" fill=\"#FF8DA1\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"40\" r=\"5.5\" fill=\"#FF8DA1\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"66\" cy=\"40\" r=\"5.5\" fill=\"#FF8DA1\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"82\" cy=\"40\" r=\"5.5\" fill=\"#FF8DA1\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"18\" cy=\"60\" r=\"5.5\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"34\" cy=\"60\" r=\"5.5\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  visualtimer: "<ellipse cx=\"50\" cy=\"92\" rx=\"32\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"18\" y=\"18\" width=\"64\" height=\"66\" rx=\"14\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"51\" r=\"24\" fill=\"#F3EFF9\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 51L50 27A24 24 0 1 1 28 62z\" fill=\"#FF8DA1\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"51\" r=\"4\" fill=\"#514168\"/>",
  stickerchart: "<ellipse cx=\"50\" cy=\"92\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"14\" y=\"16\" width=\"72\" height=\"70\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"14\" y=\"16\" width=\"72\" height=\"16\" rx=\"6\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M26 42h48M26 58h48M26 74h48\" stroke=\"#E2DBE9\" stroke-width=\"2\"/><circle cx=\"34\" cy=\"49\" r=\"5\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"49\" r=\"5\" fill=\"#FF8CC2\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"66\" cy=\"49\" r=\"5\" fill=\"#8AE0B5\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"34\" cy=\"65\" r=\"5\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"65\" r=\"5\" fill=\"#CEB2F5\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  cubby: "<ellipse cx=\"50\" cy=\"94\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"16\" y=\"16\" width=\"68\" height=\"72\" rx=\"6\" fill=\"#E8B87A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"24\" y=\"24\" width=\"22\" height=\"24\" rx=\"3\" fill=\"#FFF9EF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"54\" y=\"24\" width=\"22\" height=\"24\" rx=\"3\" fill=\"#FFF9EF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"24\" y=\"56\" width=\"22\" height=\"24\" rx=\"3\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"54\" y=\"56\" width=\"22\" height=\"24\" rx=\"3\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  lunchtray: "<ellipse cx=\"50\" cy=\"86\" rx=\"42\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"10\" y=\"22\" width=\"80\" height=\"58\" rx=\"10\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"18\" y=\"30\" width=\"28\" height=\"20\" rx=\"5\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"52\" y=\"30\" width=\"30\" height=\"20\" rx=\"5\" fill=\"#8AE0B5\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"18\" y=\"56\" width=\"64\" height=\"16\" rx=\"5\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  chalkduster: "<ellipse cx=\"50\" cy=\"82\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"14\" y=\"42\" width=\"72\" height=\"24\" rx=\"5\" fill=\"#D9A066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"14\" y=\"58\" width=\"72\" height=\"12\" rx=\"4\" fill=\"#6D5C8A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M24 48h52\" stroke=\"#F4CFA0\" stroke-width=\"3\" stroke-linecap=\"round\"/>",
  magnet: "<ellipse cx=\"50\" cy=\"92\" rx=\"30\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M24 22v36a26 26 0 0 0 52 0V22H60v36a10 10 0 0 1-20 0V22z\" fill=\"#FF7B8E\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"24\" y=\"20\" width=\"16\" height=\"14\" rx=\"2\" fill=\"#D9E2EC\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"60\" y=\"20\" width=\"16\" height=\"14\" rx=\"2\" fill=\"#D9E2EC\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  testtube: "<ellipse cx=\"50\" cy=\"94\" rx=\"20\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><g transform=\"rotate(18 50 50)\"><rect x=\"38\" y=\"14\" width=\"24\" height=\"62\" rx=\"12\" fill=\"#DCF3FF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M38 46h24v18a12 12 0 0 1-24 0z\" fill=\"#8AE0B5\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"34\" y=\"10\" width=\"32\" height=\"8\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"48\" cy=\"58\" r=\"2.6\" fill=\"#FFFFFF\"/><circle cx=\"53\" cy=\"68\" r=\"2\" fill=\"#FFFFFF\"/></g>",
  beaker: "<ellipse cx=\"50\" cy=\"94\" rx=\"30\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M26 20h48l-2 62q0 8-8 8H36q-8 0-8-8z\" fill=\"#DCF3FF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M27 52h46l-1 30q0 6-6 6H34q-6 0-6-6z\" fill=\"#CEB2F5\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"22\" y=\"16\" width=\"56\" height=\"8\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M34 40h10M34 56h12M34 72h10\" stroke=\"#514168\" stroke-width=\"2\" stroke-linecap=\"round\"/><circle cx=\"56\" cy=\"64\" r=\"3\" fill=\"#FFFFFF\"/><circle cx=\"62\" cy=\"76\" r=\"2\" fill=\"#FFFFFF\"/>",
  stopwatch: "<ellipse cx=\"50\" cy=\"94\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"44\" y=\"8\" width=\"12\" height=\"10\" rx=\"3\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M72 22l8 8\" stroke=\"#FF8CC2\" stroke-width=\"6\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"54\" r=\"34\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"54\" r=\"25\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 54V36M50 54l12 8\" stroke=\"#514168\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"54\" r=\"3.4\" fill=\"#FF7B8E\"/>",
  nametag: "<ellipse cx=\"50\" cy=\"86\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"14\" y=\"26\" width=\"72\" height=\"52\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"14\" y=\"26\" width=\"72\" height=\"18\" rx=\"7\" fill=\"#FF8DA1\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M26 58h48\" stroke=\"#CEB2F5\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"22\" r=\"4\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  weatherwheel: "<ellipse cx=\"50\" cy=\"93\" rx=\"32\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><circle cx=\"50\" cy=\"52\" r=\"35\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 52V17A35 35 0 0 1 85 52z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 52H85A35 35 0 0 1 50 87z\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 52V87A35 35 0 0 1 15 52z\" fill=\"#8AE0B5\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 52H15A35 35 0 0 1 50 17z\" fill=\"#CEB2F5\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 52l14-14\" stroke=\"#514168\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"52\" r=\"5\" fill=\"#FF7EB8\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  puppetstage: "<ellipse cx=\"50\" cy=\"94\" rx=\"42\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"12\" y=\"18\" width=\"76\" height=\"70\" rx=\"6\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"22\" y=\"28\" width=\"56\" height=\"36\" rx=\"4\" fill=\"#DCF3FF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M22 28q10 22 0 36h10l4-36zM78 28q-10 22 0 36H68l-4-36z\" fill=\"#FF7EB8\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"20\" y=\"64\" width=\"60\" height=\"8\" rx=\"3\" fill=\"#E8B87A\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  desk: "<ellipse cx=\"50\" cy=\"94\" rx=\"42\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M20 42v48M80 42v48\" stroke=\"#514168\" stroke-width=\"5.5\" stroke-linecap=\"round\"/><rect x=\"12\" y=\"34\" width=\"76\" height=\"12\" rx=\"4\" fill=\"#E8B87A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"20\" y=\"46\" width=\"60\" height=\"14\" rx=\"3\" fill=\"#F4CFA0\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"53\" r=\"2.6\" fill=\"#514168\"/>",
  constructionpaper: "<ellipse cx=\"50\" cy=\"94\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"16\" y=\"18\" width=\"54\" height=\"68\" rx=\"4\" fill=\"#FF8DA1\" transform=\"rotate(-10 43 52)\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"24\" y=\"18\" width=\"54\" height=\"68\" rx=\"4\" fill=\"#FFE066\" transform=\"rotate(-2 51 52)\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"32\" y=\"18\" width=\"54\" height=\"68\" rx=\"4\" fill=\"#7CC4F8\" transform=\"rotate(7 59 52)\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  ladybug: "<ellipse cx=\"50\" cy=\"92\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M26 42L14 34M22 58H10M26 74L14 82M74 42l12-8M78 58h12M74 74l12 8\" stroke=\"#514168\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"28\" r=\"14\" fill=\"#514168\"/><circle cx=\"44\" cy=\"24\" r=\"2.4\" fill=\"#FFFFFF\"/><circle cx=\"56\" cy=\"24\" r=\"2.4\" fill=\"#FFFFFF\"/><ellipse cx=\"50\" cy=\"58\" rx=\"28\" ry=\"26\" fill=\"#FF6B81\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 32v52\" stroke=\"#514168\" stroke-width=\"2.6\"/><circle cx=\"38\" cy=\"48\" r=\"4.5\" fill=\"#514168\"/><circle cx=\"62\" cy=\"48\" r=\"4.5\" fill=\"#514168\"/><circle cx=\"36\" cy=\"66\" r=\"4\" fill=\"#514168\"/><circle cx=\"64\" cy=\"66\" r=\"4\" fill=\"#514168\"/>",
  snail: "<ellipse cx=\"50\" cy=\"92\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M16 80h58q14 0 14-14t-12-16q-6 0-8 10q-10 10-28 10H16z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M80 48l6-14M72 48l-2-14\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><circle cx=\"86\" cy=\"34\" r=\"3\" fill=\"#514168\"/><circle cx=\"70\" cy=\"34\" r=\"3\" fill=\"#514168\"/><circle cx=\"42\" cy=\"54\" r=\"23\" fill=\"#FFB35C\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M42 54a6 6 0 1 1 6 6a12 12 0 1 1-14-12\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linecap=\"round\"/>",
  caterpillar: "<ellipse cx=\"50\" cy=\"84\" rx=\"42\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><circle cx=\"22\" cy=\"66\" r=\"11\" fill=\"#8AE0B5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"38\" cy=\"58\" r=\"12\" fill=\"#A7F0C9\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"54\" cy=\"62\" r=\"12\" fill=\"#8AE0B5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"72\" cy=\"54\" r=\"15\" fill=\"#7DE0B8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"76\" cy=\"50\" r=\"2.8\" fill=\"#514168\"/><circle cx=\"81\" cy=\"56\" r=\"2.2\" fill=\"#FF8CC2\"/><path d=\"M68 40l-4-12M78 40l6-12\" stroke=\"#514168\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>",
  butterfly: "<ellipse cx=\"50\" cy=\"92\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><ellipse cx=\"30\" cy=\"40\" rx=\"20\" ry=\"18\" fill=\"#CEB2F5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"70\" cy=\"40\" rx=\"20\" ry=\"18\" fill=\"#CEB2F5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"32\" cy=\"68\" rx=\"15\" ry=\"13\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"68\" cy=\"68\" rx=\"15\" ry=\"13\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"26\" cy=\"36\" r=\"6\" fill=\"#FFE066\"/><circle cx=\"74\" cy=\"36\" r=\"6\" fill=\"#FFE066\"/><path d=\"M46 28q-6-12-12-10M54 28q6-12 12-10\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><rect x=\"46\" y=\"26\" width=\"8\" height=\"50\" rx=\"4\" fill=\"#514168\"/>",
  bee: "<ellipse cx=\"50\" cy=\"90\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><ellipse cx=\"38\" cy=\"32\" rx=\"12\" ry=\"15\" transform=\"rotate(-24 38 32)\" fill=\"#DCF3FF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"62\" cy=\"32\" rx=\"12\" ry=\"15\" transform=\"rotate(24 62 32)\" fill=\"#DCF3FF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"58\" rx=\"28\" ry=\"20\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M36 41v34M50 38v40M64 41v34\" stroke=\"#514168\" stroke-width=\"6\"/><circle cx=\"68\" cy=\"52\" r=\"2.6\" fill=\"#514168\"/>",
  sunflower: "<ellipse cx=\"50\" cy=\"95\" rx=\"22\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M50 56v36\" stroke=\"#59C498\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M50 78q16-12 24-4q-8 12-24 4z\" fill=\"#8AE0B5\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"18\" rx=\"6.5\" ry=\"12\" transform=\"rotate(0 50 38)\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"18\" rx=\"6.5\" ry=\"12\" transform=\"rotate(36 50 38)\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"18\" rx=\"6.5\" ry=\"12\" transform=\"rotate(72 50 38)\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"18\" rx=\"6.5\" ry=\"12\" transform=\"rotate(108 50 38)\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"18\" rx=\"6.5\" ry=\"12\" transform=\"rotate(144 50 38)\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"18\" rx=\"6.5\" ry=\"12\" transform=\"rotate(180 50 38)\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"18\" rx=\"6.5\" ry=\"12\" transform=\"rotate(216 50 38)\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"18\" rx=\"6.5\" ry=\"12\" transform=\"rotate(252 50 38)\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"18\" rx=\"6.5\" ry=\"12\" transform=\"rotate(288 50 38)\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"18\" rx=\"6.5\" ry=\"12\" transform=\"rotate(324 50 38)\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"38\" r=\"14\" fill=\"#9E6A43\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"45\" cy=\"37\" r=\"1.8\" fill=\"#FFE066\"/><circle cx=\"55\" cy=\"37\" r=\"1.8\" fill=\"#FFE066\"/><path d=\"M46 42q4 3 8 0\" fill=\"none\" stroke=\"#FFE066\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>",
  tulip: "<ellipse cx=\"50\" cy=\"94\" rx=\"22\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M50 54v38\" stroke=\"#59C498\" stroke-width=\"5.5\" stroke-linecap=\"round\"/><path d=\"M50 84q-18-16-24-4q8 12 24 4zM50 78q18-16 24-4q-8 12-24 4z\" fill=\"#8AE0B5\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M32 34c0-18 10-20 18-6c8-14 18-12 18 6c0 16-8 24-18 24s-18-8-18-24z\" fill=\"#FF7EB8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M42 28q8-12 16 0\" fill=\"none\" stroke=\"#FFB3D6\" stroke-width=\"3\" stroke-linecap=\"round\"/>",
  mushroom: "<ellipse cx=\"50\" cy=\"94\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M36 56h28l4 32q0 4-4 4H36q-4 0-4-4z\" fill=\"#FFF4DC\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M12 58c0-30 16-44 38-44s38 14 38 44z\" fill=\"#FF7B8E\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"34\" cy=\"36\" r=\"7\" fill=\"#FFFFFF\"/><circle cx=\"62\" cy=\"40\" r=\"8\" fill=\"#FFFFFF\"/><circle cx=\"48\" cy=\"24\" r=\"5\" fill=\"#FFFFFF\"/>",
  wheelbarrow: "<ellipse cx=\"50\" cy=\"92\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M34 62l-5 24M32 72l42 4\" fill=\"none\" stroke=\"#514168\" stroke-width=\"4.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M10 42l64 34\" fill=\"none\" stroke=\"#514168\" stroke-width=\"5.2\" stroke-linecap=\"round\"/><path d=\"M8 41l11 5.8\" fill=\"none\" stroke=\"#514168\" stroke-width=\"8.5\" stroke-linecap=\"round\"/><path d=\"M8 41l11 5.8\" fill=\"none\" stroke=\"#FF8CC2\" stroke-width=\"4.2\" stroke-linecap=\"round\"/><path d=\"M32 42c6-14 28-15 39-1z\" fill=\"#9E6E4B\" stroke=\"#514168\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M51 30v-8\" fill=\"none\" stroke=\"#4CA96B\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M51 23c-5-6-11-4-10 1 4 2 8 1 10-1zM51 22c5-6 11-4 10 1-4 2-8 1-10-1z\" fill=\"#8AE0B5\" stroke=\"#514168\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><path d=\"M24 41h54l-9 22c-2 4-5 6-10 6H38c-5 0-8-3-9-8z\" fill=\"#8AE0B5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><rect x=\"21\" y=\"38\" width=\"60\" height=\"6.5\" rx=\"3.2\" fill=\"#B8F0D2\" stroke=\"#514168\" stroke-width=\"2\"/><path d=\"M32 49l2 11\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.2\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"74\" cy=\"76\" r=\"13\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"4\"/><circle cx=\"74\" cy=\"76\" r=\"5\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"1.8\"/>",
  trowel: "<ellipse cx=\"50\" cy=\"94\" rx=\"26\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><g transform=\"rotate(28 50 50)\"><rect x=\"44\" y=\"54\" width=\"12\" height=\"32\" rx=\"6\" fill=\"#FF8CC2\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 10L68 48q-18 14-36 0z\" fill=\"#D9E2EC\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 18v26\" stroke=\"#FFFFFF\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g>",
  rake: "<ellipse cx=\"50\" cy=\"94\" rx=\"30\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M50 10v52\" stroke=\"#514168\" stroke-width=\"9\" stroke-linecap=\"round\"/><path d=\"M50 10v52\" stroke=\"#D9A066\" stroke-width=\"4.5\" stroke-linecap=\"round\"/><rect x=\"20\" y=\"58\" width=\"60\" height=\"10\" rx=\"4\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M26 68v22M38 68v22M50 68v22M62 68v22M74 68v22\" stroke=\"#514168\" stroke-width=\"4\" stroke-linecap=\"round\"/>",
  seedpacket: "<ellipse cx=\"50\" cy=\"94\" rx=\"30\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"22\" y=\"14\" width=\"56\" height=\"76\" rx=\"6\" fill=\"#FFF4DC\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"22\" y=\"14\" width=\"56\" height=\"16\" rx=\"5\" fill=\"#8AE0B5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"54\" r=\"14\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"54\" r=\"6\" fill=\"#FFE066\"/><path d=\"M36 78h28\" stroke=\"#D9A066\" stroke-width=\"3\" stroke-linecap=\"round\"/>",
  birdfeeder: "<ellipse cx=\"50\" cy=\"94\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M50 10v14\" stroke=\"#514168\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><path d=\"M18 36L50 18l32 18z\" fill=\"#FF8DA1\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"30\" y=\"36\" width=\"40\" height=\"40\" rx=\"4\" fill=\"#DCF3FF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M31 58h38v17H31z\" fill=\"#FFE066\"/><rect x=\"20\" y=\"76\" width=\"60\" height=\"10\" rx=\"5\" fill=\"#D9A066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  swing: "<ellipse cx=\"50\" cy=\"94\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M16 16h68M30 16v52M70 16v52\" stroke=\"#514168\" stroke-width=\"4.5\" stroke-linecap=\"round\"/><rect x=\"24\" y=\"66\" width=\"52\" height=\"12\" rx=\"6\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"30\" cy=\"16\" r=\"4\" fill=\"#FF7EB8\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"70\" cy=\"16\" r=\"4\" fill=\"#FF7EB8\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  slide: "<ellipse cx=\"50\" cy=\"94\" rx=\"42\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M22 24v64M12 40h20M12 58h20M12 74h20\" stroke=\"#514168\" stroke-width=\"4.8\" stroke-linecap=\"round\"/><path d=\"M22 24h16l40 60q6 8 12 4\" fill=\"none\" stroke=\"#514168\" stroke-width=\"14\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M22 24h16l40 60q6 8 12 4\" fill=\"none\" stroke=\"#7CC4F8\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
  sandbox: "<ellipse cx=\"50\" cy=\"92\" rx=\"40\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M14 58C22 39 45 36 58 45C68 48 76 44 86 58Z\" fill=\"#FFE7A3\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><path d=\"M60 32q8-10 16 0\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M60 32h16l-3 18h-10z\" fill=\"#FF8DA1\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\"/><ellipse cx=\"68\" cy=\"32\" rx=\"8\" ry=\"2.5\" fill=\"#FFB3C1\" stroke=\"#514168\" stroke-width=\"1.6\"/><path d=\"M34 22l6 24\" fill=\"none\" stroke=\"#514168\" stroke-width=\"4.2\" stroke-linecap=\"round\"/><path d=\"M31 20q3-6 7-1\" fill=\"none\" stroke=\"#7CC4F8\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M35 43h11l-2 10q-3.5 3-7 0z\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\"/><rect x=\"10\" y=\"56\" width=\"80\" height=\"28\" rx=\"4\" fill=\"#DAA067\" stroke=\"#514168\" stroke-width=\"2.6\"/><path d=\"M12 70h76\" fill=\"none\" stroke=\"#B67A44\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><rect x=\"6\" y=\"51\" width=\"88\" height=\"9\" rx=\"4\" fill=\"#F0C693\" stroke=\"#514168\" stroke-width=\"2.6\"/>",
  sandcastle: "<ellipse cx=\"50\" cy=\"94\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"18\" y=\"48\" width=\"64\" height=\"40\" rx=\"4\" fill=\"#FFE082\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"14\" y=\"34\" width=\"18\" height=\"54\" rx=\"3\" fill=\"#F2C84B\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"68\" y=\"34\" width=\"18\" height=\"54\" rx=\"3\" fill=\"#F2C84B\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 30V14l14 6-14 6\" fill=\"#FF7EB8\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M40 88V68q10-12 20 0v20z\" fill=\"#C99259\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  picnicbasket: "<ellipse cx=\"50\" cy=\"94\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M22 46q0-32 28-32t28 32\" fill=\"none\" stroke=\"#514168\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M22 46q0-32 28-32t28 32\" fill=\"none\" stroke=\"#E8B87A\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><path d=\"M12 46h76l-6 42H18z\" fill=\"#E8B87A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M16 58h68M18 72h64M32 46l-2 42M50 46v42M68 46l2 42\" stroke=\"#B87A3A\" stroke-width=\"2.2\"/><rect x=\"12\" y=\"40\" width=\"76\" height=\"9\" rx=\"4\" fill=\"#FF8DA1\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  rainbow: "<ellipse cx=\"50\" cy=\"86\" rx=\"42\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M12 72a38 38 0 0 1 76 0\" fill=\"none\" stroke=\"#FF8DA1\" stroke-width=\"9\" stroke-linecap=\"round\"/><path d=\"M21 72a29 29 0 0 1 58 0\" fill=\"none\" stroke=\"#FFE066\" stroke-width=\"9\" stroke-linecap=\"round\"/><path d=\"M30 72a20 20 0 0 1 40 0\" fill=\"none\" stroke=\"#8AE0B5\" stroke-width=\"9\" stroke-linecap=\"round\"/><path d=\"M39 72a11 11 0 0 1 22 0\" fill=\"none\" stroke=\"#7CC4F8\" stroke-width=\"9\" stroke-linecap=\"round\"/><path d=\"M8 74a8 8 0 0 1 16-4a7 7 0 0 1 10 8H10a6 6 0 0 1-2-4zM66 78a7 7 0 0 1 10-8a8 8 0 0 1 16 4a6 6 0 0 1-2 4z\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  sun: "<g stroke=\"#F6B567\" stroke-width=\"5.5\" stroke-linecap=\"round\"><path d=\"M50 8v10M50 82v10M8 50h10M82 50h10M20 20l8 8M72 72l8 8M80 20l-8 8M28 72l-8 8\"/></g><circle cx=\"50\" cy=\"50\" r=\"24\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"42\" cy=\"48\" r=\"2.6\" fill=\"#514168\"/><circle cx=\"58\" cy=\"48\" r=\"2.6\" fill=\"#514168\"/><path d=\"M43 56q7 6 14 0\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>",
  cloud: "<ellipse cx=\"50\" cy=\"86\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M22 72a16 16 0 0 1 4-31a22 22 0 0 1 41-5a16 16 0 0 1 11 36z\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"40\" cy=\"58\" r=\"2.4\" fill=\"#514168\"/><circle cx=\"58\" cy=\"58\" r=\"2.4\" fill=\"#514168\"/><path d=\"M45 64q4 4 8 0\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2\" stroke-linecap=\"round\"/>",
  star: "<ellipse cx=\"50\" cy=\"92\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M50 12l11 23l25 3.6l-18 17.6l4.2 24.8L50 69.4L27.8 81L32 56.2L14 38.6L39 35z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"43\" cy=\"48\" r=\"2.4\" fill=\"#514168\"/><circle cx=\"57\" cy=\"48\" r=\"2.4\" fill=\"#514168\"/><path d=\"M46 55q4 3.4 8 0\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2\" stroke-linecap=\"round\"/>",
  moon: "<ellipse cx=\"50\" cy=\"92\" rx=\"26\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M62 16A34 34 0 1 0 82 68A27 27 0 1 1 62 16z\" fill=\"#FFF3B0\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"38\" cy=\"48\" r=\"2.6\" fill=\"#514168\"/><circle cx=\"44\" cy=\"56\" r=\"3\" fill=\"#FF9FC9\" opacity=\".7\"/><path d=\"M70 28l1.6 3.4l3.4 1.6l-3.4 1.6L70 38l-1.6-3.4L65 33l3.4-1.6z\" fill=\"#FFE066\"/>",
  blender: "<ellipse cx=\"50\" cy=\"94\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"34\" y=\"10\" width=\"32\" height=\"10\" rx=\"4\" fill=\"#514168\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M28 20h44l-6 40H34z\" fill=\"#DCF3FF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M32 42h36l-3 18H35z\" fill=\"#FF9FC9\" opacity=\".8\"/><rect x=\"26\" y=\"60\" width=\"48\" height=\"30\" rx=\"8\" fill=\"#8AE0B5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"75\" r=\"7\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  kettle: "<ellipse cx=\"50\" cy=\"94\" rx=\"32\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M68 38h10q12 0 12 16t-12 16H68\" fill=\"none\" stroke=\"#514168\" stroke-width=\"9\" stroke-linecap=\"round\"/><path d=\"M28 42L14 34l4 18\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M26 26h44l6 56q0 8-8 8H28q-8 0-8-8z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"28\" y=\"20\" width=\"40\" height=\"8\" rx=\"4\" fill=\"#FF8CC2\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  fridge: "<ellipse cx=\"50\" cy=\"94\" rx=\"30\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"24\" y=\"12\" width=\"52\" height=\"80\" rx=\"8\" fill=\"#DCF3FF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M24 42h52\" stroke=\"#514168\" stroke-width=\"2.6\"/><path d=\"M34 24v10M34 54v20\" stroke=\"#7CC4F8\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"62\" cy=\"28\" r=\"4\" fill=\"#FF8CC2\"/>",
  washingmachine: "<ellipse cx=\"50\" cy=\"94\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"18\" y=\"16\" width=\"64\" height=\"74\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"18\" y=\"16\" width=\"64\" height=\"18\" rx=\"6\" fill=\"#CEB2F5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"68\" cy=\"25\" r=\"4\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"60\" r=\"21\" fill=\"#DCF3FF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M32 62q10-8 18 0t18 0a19 19 0 0 1-36 0z\" fill=\"#7CC4F8\"/>",
  waffle: "<ellipse cx=\"50\" cy=\"92\" rx=\"34\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"16\" y=\"18\" width=\"68\" height=\"68\" rx=\"14\" fill=\"#F4CFA0\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M28 24v56M42 24v56M58 24v56M72 24v56M22 32h56M22 46h56M22 60h56M22 74h56\" stroke=\"#C99259\" stroke-width=\"3.2\"/><rect x=\"40\" y=\"40\" width=\"20\" height=\"16\" rx=\"4\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  pancake: "<ellipse cx=\"50\" cy=\"92\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><ellipse cx=\"50\" cy=\"76\" rx=\"36\" ry=\"12\" fill=\"#F4CFA0\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"62\" rx=\"34\" ry=\"12\" fill=\"#FFE099\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"48\" rx=\"32\" ry=\"12\" fill=\"#F4CFA0\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M30 48q20 12 40 0q2 10-8 14q-6 12-12 0q-8 10-14 0q-10 4-6-14z\" fill=\"#C97B3A\" opacity=\".82\"/><rect x=\"40\" y=\"34\" width=\"20\" height=\"10\" rx=\"3\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  icecream: "<ellipse cx=\"50\" cy=\"95\" rx=\"24\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M34 50h32L50 92z\" fill=\"#E8B87A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M39 58l14 14M61 58L47 72\" stroke=\"#C99259\" stroke-width=\"2.2\"/><circle cx=\"50\" cy=\"40\" r=\"19\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"24\" r=\"12\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"11\" r=\"5\" fill=\"#FF6B81\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  popcorn: "<ellipse cx=\"50\" cy=\"94\" rx=\"30\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><circle cx=\"34\" cy=\"30\" r=\"11\" fill=\"#FFF7D6\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"22\" r=\"12\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"66\" cy=\"30\" r=\"11\" fill=\"#FFF7D6\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M24 38h52l-8 52H32z\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M32 38l4 52M48 38v52M64 38l-4 52\" stroke=\"#FF7B8E\" stroke-width=\"7\"/>",
  egg: "<ellipse cx=\"50\" cy=\"94\" rx=\"24\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M50 14c18 0 28 28 28 48c0 18-12 28-28 28S22 80 22 62c0-20 10-48 28-48z\" fill=\"#FFF9EF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M34 40q4-14 14-16\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\"/>",
  avocado: "<ellipse cx=\"50\" cy=\"94\" rx=\"26\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M50 14c14 0 26 26 26 48c0 18-12 28-26 28S24 80 24 62c0-22 12-48 26-48z\" fill=\"#59C498\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 22c10 0 19 22 19 40c0 14-9 21-19 21s-19-7-19-21c0-18 9-40 19-40z\" fill=\"#D4F573\"/><circle cx=\"50\" cy=\"64\" r=\"12\" fill=\"#9E6A43\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"46\" cy=\"59\" r=\"3\" fill=\"#FFFFFF\" opacity=\".6\"/>",
  broccoli: "<ellipse cx=\"50\" cy=\"94\" rx=\"26\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M40 52h20l4 36H36z\" fill=\"#A7E8C6\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"32\" cy=\"44\" r=\"16\" fill=\"#59C498\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"68\" cy=\"44\" r=\"16\" fill=\"#59C498\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"30\" r=\"18\" fill=\"#6ED3A5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  tomato: "<ellipse cx=\"50\" cy=\"93\" rx=\"30\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><ellipse cx=\"50\" cy=\"58\" rx=\"34\" ry=\"29\" fill=\"#FF7B8E\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M50 28l-6-10l6 6l6-6l-6 10M34 32l16-4l16 4l-16 8z\" fill=\"#59C498\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M26 52q4-10 12-12\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" opacity=\".82\"/>",
  corn: "<ellipse cx=\"50\" cy=\"94\" rx=\"24\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><ellipse cx=\"50\" cy=\"44\" rx=\"16\" ry=\"30\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M36 32h28M34 44h32M36 56h28M44 18v52M56 18v52\" stroke=\"#F2B640\" stroke-width=\"2.2\"/><path d=\"M34 52q-14 26 16 38q-6-22-16-38zM66 52q14 26-16 38q6-22 16-38z\" fill=\"#8AE0B5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  pumpkin: "<ellipse cx=\"50\" cy=\"94\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M50 28v-10q0-6 6-6\" fill=\"none\" stroke=\"#59C498\" stroke-width=\"6\" stroke-linecap=\"round\"/><ellipse cx=\"34\" cy=\"58\" rx=\"22\" ry=\"28\" fill=\"#FFB35C\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"66\" cy=\"58\" rx=\"22\" ry=\"28\" fill=\"#FFB35C\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"58\" rx=\"18\" ry=\"30\" fill=\"#FFC57A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  pineapple: "<ellipse cx=\"50\" cy=\"94\" rx=\"26\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M50 32L36 12l14 8l14-8zM50 32L24 22l18 6M50 32l26-10l-18 6\" fill=\"#7DE0B8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"60\" rx=\"22\" ry=\"28\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M34 46l32 28M66 46L34 74M32 60h36\" stroke=\"#EAB833\" stroke-width=\"2.4\"/>",
  cherry: "<ellipse cx=\"50\" cy=\"92\" rx=\"32\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M34 56q10-32 18-40q8 14 14 40\" fill=\"none\" stroke=\"#59C498\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><circle cx=\"34\" cy=\"66\" r=\"18\" fill=\"#FF6B81\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"66\" cy=\"66\" r=\"18\" fill=\"#FF6B81\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"28\" cy=\"59\" r=\"3.4\" fill=\"#FFFFFF\" opacity=\".8\"/><circle cx=\"60\" cy=\"59\" r=\"3.4\" fill=\"#FFFFFF\" opacity=\".8\"/>",
  croissant: "<ellipse cx=\"50\" cy=\"86\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M12 68q4-36 38-36t38 36q-12 10-20-2q-18 8-36 0q-8 12-20 2z\" fill=\"#F4CFA0\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M34 36l-4 28M50 32v34M66 36l4 28\" stroke=\"#C99259\" stroke-width=\"2.6\" stroke-linecap=\"round\"/>",
  pretzel: "<ellipse cx=\"50\" cy=\"90\" rx=\"34\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M50 76C14 82 6 38 30 26c16-6 24 12 20 30c-4-18 4-36 20-30c24 12 16 56-20 50z\" fill=\"none\" stroke=\"#514168\" stroke-width=\"14\" stroke-linejoin=\"round\"/><path d=\"M50 76C14 82 6 38 30 26c16-6 24 12 20 30c-4-18 4-36 20-30c24 12 16 56-20 50z\" fill=\"none\" stroke=\"#D9A066\" stroke-width=\"8.5\" stroke-linejoin=\"round\"/><circle cx=\"28\" cy=\"36\" r=\"2\" fill=\"#FFFFFF\"/><circle cx=\"72\" cy=\"36\" r=\"2\" fill=\"#FFFFFF\"/><circle cx=\"50\" cy=\"70\" r=\"2\" fill=\"#FFFFFF\"/>",
  firstaidkit: "<ellipse cx=\"50\" cy=\"92\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M36 28V16h28v12\" fill=\"none\" stroke=\"#514168\" stroke-width=\"6\" stroke-linecap=\"round\"/><rect x=\"12\" y=\"28\" width=\"76\" height=\"58\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"44\" y=\"42\" width=\"12\" height=\"30\" rx=\"3\" fill=\"#FF7B8E\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"35\" y=\"51\" width=\"30\" height=\"12\" rx=\"3\" fill=\"#FF7B8E\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  thermometer: "<ellipse cx=\"50\" cy=\"94\" rx=\"20\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"40\" y=\"12\" width=\"20\" height=\"58\" rx=\"10\" fill=\"#DCF3FF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"74\" r=\"16\" fill=\"#FF7B8E\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"46\" y=\"34\" width=\"8\" height=\"36\" rx=\"4\" fill=\"#FF7B8E\"/><path d=\"M60 28h8M60 40h6M60 52h8\" stroke=\"#514168\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>",
  fan: "<ellipse cx=\"50\" cy=\"94\" rx=\"30\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M34 88h32M50 74v14\" stroke=\"#514168\" stroke-width=\"6\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"44\" r=\"32\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"28\" rx=\"7\" ry=\"12\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"64\" cy=\"52\" rx=\"7\" ry=\"12\" transform=\"rotate(120 64 52)\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"36\" cy=\"52\" rx=\"7\" ry=\"12\" transform=\"rotate(240 36 52)\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"44\" r=\"8\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  lightbulb: "<ellipse cx=\"50\" cy=\"94\" rx=\"22\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M50 14a26 26 0 0 0-16 46v12h32V60a26 26 0 0 0-16-46z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"36\" y=\"70\" width=\"28\" height=\"16\" rx=\"5\" fill=\"#D9E2EC\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M38 76h24M38 82h24\" stroke=\"#514168\" stroke-width=\"2\"/><path d=\"M40 30q6-8 14-8\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.4\" stroke-linecap=\"round\"/>",
  doormat: "<ellipse cx=\"50\" cy=\"84\" rx=\"42\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><polygon points=\"18,40 82,40 94,76 6,76\" fill=\"#E8B87A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polygon points=\"24,47 76,47 84,69 16,69\" fill=\"none\" stroke=\"#B87A3A\" stroke-width=\"2.4\" stroke-dasharray=\"4 4\"/><text x=\"50\" y=\"63\" text-anchor=\"middle\" font-family=\"Fredoka,sans-serif\" font-weight=\"700\" font-size=\"11\" fill=\"#514168\">HELLO</text>",
  coatrack: "<ellipse cx=\"50\" cy=\"94\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M50 12v74M30 90l20-12l20 12M50 28L34 18M50 28l16-10M50 42l-14-8\" stroke=\"#514168\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M50 12v74M30 90l20-12l20 12M50 28L34 18M50 28l16-10M50 42l-14-8\" stroke=\"#D9A066\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><circle cx=\"34\" cy=\"18\" r=\"4\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"66\" cy=\"18\" r=\"4\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  parachute: "<ellipse cx=\"50\" cy=\"92\" rx=\"22\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M12 50L50 80M28 50L50 80M44 50L50 80M56 50L50 80M72 50L50 80M88 50L50 80\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2\" stroke-linecap=\"round\"/><rect x=\"42\" y=\"79\" width=\"16\" height=\"9\" rx=\"3\" fill=\"#FFB35C\" stroke=\"#514168\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M10 50C10 24 28 14 50 14C72 14 90 24 90 50Z\" fill=\"#CEB2F5\"/><path d=\"M50 14C28 14 10 24 10 50H28C28 29 38 14 50 14Z\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M50 14C38 14 28 29 28 50H44C44 30 47 14 50 14Z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M50 14C53 14 56 30 56 50H72C72 29 62 14 50 14Z\" fill=\"#8AE0B5\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M50 14C62 14 72 29 72 50H90C90 24 72 14 50 14Z\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M10 50C10 24 28 14 50 14C72 14 90 24 90 50Z\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><circle cx=\"50\" cy=\"14\" r=\"3.5\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\"/><path d=\"M24 34q6-9 14-12\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.2\" stroke-linecap=\"round\" opacity=\".75\"/>",
  ribbonwand: "<ellipse cx=\"50\" cy=\"94\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M20 88l28-40\" stroke=\"#FFE066\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M48 48c16-28 40-10 26 14s20 26 12 2\" fill=\"none\" stroke=\"#FF7EB8\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M48 48c16-28 40-10 26 14s20 26 12 2\" fill=\"none\" stroke=\"#514168\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>",
  yogamat: "<ellipse cx=\"50\" cy=\"88\" rx=\"40\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><ellipse cx=\"26\" cy=\"54\" rx=\"14\" ry=\"26\" fill=\"#CEB2F5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M26 28h50a14 26 0 0 1 0 52H26z\" fill=\"#A88CE8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"26\" cy=\"54\" rx=\"6\" ry=\"12\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"26\" cy=\"54\" rx=\"14\" ry=\"26\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  steppingstone: "<ellipse cx=\"50\" cy=\"86\" rx=\"42\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M12 72l10-18h20l10 18z\" fill=\"#FF8DA1\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M46 60l10-20h20l10 20z\" fill=\"#8AE0B5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M28 84l10-14h24l10 14z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  tunnel: "<ellipse cx=\"50\" cy=\"90\" rx=\"40\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M32 26H66C81 26 86 38 86 54C86 70 81 82 66 82H32Z\" fill=\"#7CC4F8\"/><path d=\"M42 26H54C61 36 61 72 54 82H42C49 72 49 36 42 26Z\" fill=\"#FFE066\"/><path d=\"M54 26H66C73 36 73 72 66 82H54C61 72 61 36 54 26Z\" fill=\"#FF9FC9\"/><path d=\"M66 26C81 26 86 38 86 54C86 70 81 82 66 82C73 72 73 36 66 26Z\" fill=\"#8AE0B5\"/><path d=\"M32 26H66C81 26 86 38 86 54C86 70 81 82 66 82H32Z\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><path d=\"M40 31h24\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.2\" stroke-linecap=\"round\" opacity=\".6\"/><ellipse cx=\"32\" cy=\"54\" rx=\"18\" ry=\"28\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2.6\"/><ellipse cx=\"32\" cy=\"54\" rx=\"12\" ry=\"21\" fill=\"#514168\"/><path d=\"M22 68q10-6 20 0a12 21 0 0 1-20 0z\" fill=\"#6F5D88\"/>",
  ringtoss: "<ellipse cx=\"50\" cy=\"92\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"44\" y=\"20\" width=\"12\" height=\"60\" rx=\"5\" fill=\"#E8B87A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"16\" y=\"76\" width=\"68\" height=\"12\" rx=\"5\" fill=\"#F4CFA0\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"66\" rx=\"28\" ry=\"8\" fill=\"none\" stroke=\"#FF7EB8\" stroke-width=\"7\"/><ellipse cx=\"50\" cy=\"50\" rx=\"24\" ry=\"7\" fill=\"none\" stroke=\"#7CC4F8\" stroke-width=\"7\"/>",
  basketballhoop: "<ellipse cx=\"50\" cy=\"94\" rx=\"32\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"16\" y=\"14\" width=\"68\" height=\"44\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"34\" y=\"28\" width=\"32\" height=\"22\" rx=\"3\" fill=\"none\" stroke=\"#FF7B8E\" stroke-width=\"4\"/><path d=\"M32 54l6 34h24l6-34\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-dasharray=\"4 3\"/><ellipse cx=\"50\" cy=\"54\" rx=\"20\" ry=\"6\" fill=\"none\" stroke=\"#FF7B8E\" stroke-width=\"6\"/>",
  goalnet: "<ellipse cx=\"50\" cy=\"88\" rx=\"42\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M12 80V26h76v54\" fill=\"none\" stroke=\"#514168\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 80V26h76v54\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M26 26v54M42 26v54M58 26v54M74 26v54M12 42h76M12 60h76\" stroke=\"#C7D2E0\" stroke-width=\"2\"/>",
  toyhammer: "<ellipse cx=\"50\" cy=\"94\" rx=\"26\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"44\" y=\"34\" width=\"12\" height=\"56\" rx=\"5\" fill=\"#E8B87A\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"20\" y=\"16\" width=\"60\" height=\"24\" rx=\"8\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"20\" y=\"16\" width=\"12\" height=\"24\" rx=\"4\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"68\" y=\"16\" width=\"12\" height=\"24\" rx=\"4\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  toywrench: "<ellipse cx=\"50\" cy=\"94\" rx=\"24\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><g transform=\"rotate(36 50 50)\"><rect x=\"43\" y=\"28\" width=\"14\" height=\"54\" rx=\"6\" fill=\"#C7D2E0\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M32 22a18 18 0 1 1 36 0l-12 4V14H44v12z\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g>",
  cashregister: "<ellipse cx=\"50\" cy=\"92\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"58\" y=\"16\" width=\"24\" height=\"16\" rx=\"4\" fill=\"#DCF3FF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M18 42h64l8 30H10z\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"10\" y=\"70\" width=\"80\" height=\"18\" rx=\"5\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"79\" r=\"3.4\" fill=\"#514168\"/><rect x=\"28\" y=\"48\" width=\"10\" height=\"8\" rx=\"2\" fill=\"#FFFFFF\"/><rect x=\"44\" y=\"48\" width=\"10\" height=\"8\" rx=\"2\" fill=\"#FFFFFF\"/><rect x=\"60\" y=\"48\" width=\"10\" height=\"8\" rx=\"2\" fill=\"#8AE0B5\"/>",
  toyphone: "<ellipse cx=\"50\" cy=\"92\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M18 30q32-24 64 0q4 14-12 14q-6-10-20-10t-20 10q-16 0-12-14z\" fill=\"#FF8DA1\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M22 44h56l10 42H12z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"66\" r=\"14\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"66\" r=\"6\" fill=\"#7CC4F8\"/>",
  shoppingbasket: "<ellipse cx=\"50\" cy=\"92\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M28 46L38 22M72 46L62 22\" stroke=\"#514168\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M12 46h76l-8 40H20z\" fill=\"#FF7B8E\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"10\" y=\"42\" width=\"80\" height=\"8\" rx=\"4\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M26 56v22M42 56v22M58 56v22M74 56v22\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" opacity=\".6\"/>",
  playkitchen: "<ellipse cx=\"50\" cy=\"94\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"16\" y=\"20\" width=\"68\" height=\"68\" rx=\"8\" fill=\"#FFF9EF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"16\" y=\"20\" width=\"68\" height=\"22\" rx=\"6\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"24\" y=\"50\" width=\"52\" height=\"30\" rx=\"5\" fill=\"#DCF3FF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"32\" cy=\"31\" r=\"4\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"48\" cy=\"31\" r=\"4\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  doctorbag: "<ellipse cx=\"50\" cy=\"92\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M36 28V16h28v12\" fill=\"none\" stroke=\"#514168\" stroke-width=\"6\"/><rect x=\"12\" y=\"28\" width=\"76\" height=\"58\" rx=\"14\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"57\" r=\"18\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"45\" y=\"46\" width=\"10\" height=\"22\" rx=\"2.5\" fill=\"#FF7B8E\"/><rect x=\"39\" y=\"52\" width=\"22\" height=\"10\" rx=\"2.5\" fill=\"#FF7B8E\"/>",
  hopscotch: "<ellipse cx=\"50\" cy=\"94\" rx=\"28\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><rect x=\"38\" y=\"14\" width=\"24\" height=\"18\" rx=\"3\" fill=\"#FF9FC9\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"26\" y=\"32\" width=\"24\" height=\"18\" rx=\"3\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"50\" y=\"32\" width=\"24\" height=\"18\" rx=\"3\" fill=\"#8AE0B5\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"38\" y=\"50\" width=\"24\" height=\"18\" rx=\"3\" fill=\"#7CC4F8\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"38\" y=\"68\" width=\"24\" height=\"18\" rx=\"3\" fill=\"#CEB2F5\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>",
  heels: "<ellipse cx=\"50\" cy=\"91\" rx=\"38\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M21 31c10 4 21 15 31 28L38 64L19 52Z\" fill=\"#FFE8F2\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M14 58v26h10l3-22z\" fill=\"#FF8CC2\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"81\" width=\"10.5\" height=\"5\" rx=\"1.5\" fill=\"#514168\"/><path d=\"M20 31c-6 8-8 19-6 29 8-2 15 1 22 8 11 11 23 19 39 19 9 0 14-4 14-10 0-7-9-13-22-17-12-4-21-7-28-14-5-5-11-13-19-15z\" fill=\"#FF8CC2\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><path d=\"M22 44c9-1 19 0 26 4\" fill=\"none\" stroke=\"#514168\" stroke-width=\"5.6\" stroke-linecap=\"round\"/><path d=\"M22 44c9-1 19 0 26 4\" fill=\"none\" stroke=\"#FFB3D6\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><circle cx=\"39\" cy=\"45.5\" r=\"3.6\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"1.8\"/><path d=\"M70 61c-4-6-9-4-7 1zm0 0c4-6 9-4 7 1z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><path d=\"M62 68q8 1 13 6\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.2\" stroke-linecap=\"round\" opacity=\".75\"/>",
  kidshoe: "<ellipse cx=\"50\" cy=\"90\" rx=\"36\" ry=\"4\" fill=\"#514168\" opacity=\".13\"/><path d=\"M19 46q-5-6 0-9q4-2 6 4z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\"/><path d=\"M18 76L20 48c0-6 5-9 11-9h12c3 8 9 11 18 13l9 3c10 3 16 10 16 21z\" fill=\"#8AE0B5\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><path d=\"M20 48c0-7 5-10 11-10h12c3 6 7 9 11 10l-4 7c-9 0-17-4-23-9l-7 2z\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M64 56c12 2 22 8 22 20H63c0-8 .5-14 1-20z\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><rect x=\"44\" y=\"49\" width=\"22\" height=\"10\" rx=\"5\" transform=\"rotate(-12 55 54)\" fill=\"#FFE066\" stroke=\"#514168\" stroke-width=\"2\"/><rect x=\"50\" y=\"60\" width=\"17\" height=\"8\" rx=\"4\" transform=\"rotate(-10 58 64)\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2\"/><rect x=\"12\" y=\"75\" width=\"77\" height=\"12\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#514168\" stroke-width=\"2.6\"/><path d=\"M16 81.5h69\" fill=\"none\" stroke=\"#FF8CC2\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M22 87h7M35 87h7M48 87h7M61 87h7M74 87h5\" fill=\"none\" stroke=\"#514168\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"29\" cy=\"59\" r=\"3.2\" fill=\"#FFFFFF\" opacity=\".65\"/>"
};
ANIMATION_DRAWINGS.cup = drawAnimationCup(ANIMATION_CUP_COLORS.blue).replace(/^<svg[^>]*>|<\/svg>$/g, '');
var ANIMATION_DRAWING_NAMES = Object.keys(ANIMATION_DRAWINGS);

// Words in an item's name that match a drawing (English and Arabic). More specific names come first.
Object.assign(ANIMATION_DRAWINGS, ART_DRAWINGS);
var DRAWING_WORDS = {
  elephant: ["elephant","stuffed elephant","plush elephant"],
  giraffe: ["giraffe","stuffed giraffe","plush giraffe"],
  lion: ["lion","stuffed lion","plush lion"],
  tiger: ["tiger","stuffed tiger","plush tiger"],
  monkey: ["monkey","gorilla","ape","stuffed monkey","plush monkey","stuffed gorilla","plush gorilla","stuffed ape","plush ape"],
  horse: ["horse","pony","donkey","stuffed horse","plush horse","stuffed pony","plush pony","stuffed donkey","plush donkey"],
  cow: ["cow","bull","goat","stuffed cow","plush cow","stuffed bull","plush bull","stuffed goat","plush goat"],
  pig: ["pig","stuffed pig","plush pig"],
  sheep: ["sheep","lamb","stuffed sheep","plush sheep","stuffed lamb","plush lamb"],
  panda: ["panda","stuffed panda","plush panda"],
  koala: ["koala","stuffed koala","plush koala"],
  zebra: ["zebra","stuffed zebra","plush zebra"],
  mousetoy: ["toy mouse","mouse toy","stuffed mouse","plush mouse","hamster"],
  chicken: ["chicken","rooster","chick","stuffed chicken","plush chicken","stuffed rooster","plush rooster","stuffed chick","plush chick"],
  bird: ["bird","parrot","stuffed bird","plush bird","stuffed parrot","plush parrot"],
  owl: ["owl","stuffed owl","plush owl"],
  penguin: ["penguin","stuffed penguin","plush penguin"],
  falcon: ["falcon","eagle","hawk","stuffed falcon","plush falcon","stuffed eagle","plush eagle","stuffed hawk","plush hawk"],
  fish: ["fish","stuffed fish","plush fish"],
  shark: ["shark","stuffed shark","plush shark"],
  whale: ["whale","stuffed whale","plush whale"],
  dolphin: ["dolphin","stuffed dolphin","plush dolphin"],
  turtle: ["turtle","tortoise","stuffed turtle","plush turtle","stuffed tortoise","plush tortoise"],
  snake: ["snake","stuffed snake","plush snake"],
  crocodile: ["crocodile","alligator","stuffed crocodile","plush crocodile","stuffed alligator","plush alligator"],
  spider: ["spider","stuffed spider","plush spider"],
  camel: ["camel","stuffed camel","plush camel"],
  dragon: ["dragon","stuffed dragon","plush dragon"],
  laptop: ["laptop","macbook"],
  television: ["television","smart tv","tv screen","tv"],
  computer: ["computer","computer monitor","monitor","desktop"],
  keyboard: ["computer keyboard","keyboard"],
  computermouse: ["computer mouse","wireless mouse","mouse"],
  phone: ["cell phone","mobile phone","smartphone","iphone","phone"],
  charger: ["phone charger","charger","charging cable","usb cable","cable"],
  speaker: ["bluetooth speaker","speaker"],
  earbuds: ["earbuds","airpods","earphones"],
  gameconsole: ["nintendo switch","game console","handheld console"],
  cake: ["birthday cake","cake","chocolate cake"],
  burger: ["burger","hamburger"],
  hotdog: ["hot dog","hotdog"],
  candy: ["candy","candies","sweets"],
  lollipop: ["lollipop"],
  chocolate: ["chocolate bar","chocolate"],
  chipsbag: ["chips bag","bag of chips","chips packet","snack bag","snack packet","crisps","chips"],
  mango: ["mango"],
  cucumber: ["cucumber","zucchini"],
  potato: ["potato"],
  onion: ["onion"],
  pepper: ["bell pepper","pepper","capsicum"],
  dates: ["dates","dates bowl"],
  glass: ["drinking glass","wine glass","glass cup","glass of water","glass"],
  table: ["coffee table","table"],
  cactus: ["cactus"],
  candle: ["candle"],
  suitcase: ["suitcase","luggage"],
  wallet: ["wallet"],
  money: ["money","banknote","cash"],
  stick: ["wooden stick","stick","twig","branch"],
  ladder: ["ladder"],
  can: ["soda can","tin can","drink can","metal can"],
  sandals: ["sandal","flip flop","flip-flop"],
  skirt: ["skirt"],
  tie: ["necktie","tie"],
  pen: ["ballpoint pen","pen"],
  highlighter: ["highlighter"],
  lipstick: ["lipstick","lip gloss","lip balm"],
  nailpolish: ["nail polish"],
  gift: ["gift box","gift","present"],
  prayermat: ["prayer mat","prayer rug"],
  dallah: ["dallah","arabic coffee pot","coffee pot"],
  excavator: ["excavator","digger"],
  motorcycle: ["motorcycle","motorbike"],
  drone: ["drone","quadcopter"],
  tiles: ["magnetic tiles","magnetic tile","magna tiles","magna-tiles"],
  violin: ["violin","fiddle"],
  cloth: ["cloth","fabric","rag","tablecloth","table cloth"],
  plasticbox: ["plastic container","plastic box","storage box"],
  brushjar: ["jar of brushes","jar of paintbrushes","jar of paint brushes","jar with brushes","jar with paintbrushes","jar with paint brushes","cup of brushes","cup of paintbrushes","cup of paint brushes","cup with brushes","pot of brushes","brushes in jar","brushes in a jar","brushes in cup","brush jar","brush holder","brush cup","brush pot"],
  sketchpad: ["sketchbook","sketch book","sketchpad","sketch pad","drawing pad","drawing book","watercolor painting","watercolour painting","painting","drawing"],
  paintset: ["watercolor set","watercolour set","watercolor paint","watercolour paint","watercolor tin","watercolors","watercolours","paint set","paint box","paint tin","paint tray","paint pan","paints"],
  barbie: ["barbie doll","barbie","fashion doll","باربي"],
  mermaid: ["mermaid doll","mermaid"],
  bubblewand: ["bubble wand"],
  magicwand: ["magic wand","fairy wand","wand","عصا سحرية"],
  fairy: ["fairy doll","fairy"],
  stroller: ["doll stroller","baby stroller","stroller","pram"],
  vanity: ["vanity table","vanity mirror","vanity"],
  bulldozer: ["bulldozer","dump truck","digger","construction truck"],
  fashioncloset: ["doll closet","fashion closet","wardrobe","closet"],
  teaset: ["tea set","teaset"],
  shoppingcart: ["shopping cart","grocery cart"],
  racecar: ["race car","racecar","hot wheels","speed car"],
  schoolbus: ["school bus","toy bus","bus"],
  firetruck: ["fire truck","firetruck","fire engine"],
  ambulance: ["ambulance"],
  coloringbook: ["coloring book","colouring book"],
  musicbox: ["music box"],
  bubbles: ["bubble bottle","soap bubbles","bubbles"],
  racetrack: ["race track","racetrack","car track"],
  cuttingboard: ["cutting board","chopping board"],
  bugjar: ["bug jar","bug catcher"],
  butterflynet: ["butterfly net","bug net"],
  sleepingbag: ["sleeping bag"],
  nightlight: ["nightlight","night light"],
  slapbracelet: ["slap bracelet"],
  paperbag: ["paper bag","lunch bag","craft bag"],
  shoebox: ["shoebox","shoe box"],
  bowtie: ["bow tie","bowtie"],
  piratehat: ["pirate hat"],
  hopperball: ["hopper ball","bouncy hopper","hop ball"],
  squishy: ["squishy","stress ball"],
  dishsoap: ["dish soap","dishwashing liquid"],
  teacup: ["teacup","tea cup"],
  eggcup: ["egg cup"],
  icecubetray: ["ice cube tray","ice tray"],
  chalkboard: ["chalkboard","blackboard"],
  binderclip: ["binder clip"],
  paintjar: ["paint jar","tempera paint","finger paint"],
  pastel: ["oil pastel","chalk pastel","pastel"],
  bookshelf: ["bookshelf","bookcase"],
  bathmat: ["bathmat","bath mat"],
  alarmclock: ["alarm clock"],
  hamper: ["laundry hamper","laundry basket","hamper"],
  vase: ["flower vase","vase"],
  tangle: ["tangle toy","fidget tangle","tangle"],
  saltshaker: ["salt shaker","pepper shaker"],
  sharpener: ["pencil sharpener","sharpener"],
  binder: ["ring binder","binder"],
  rug: ["throw rug","area rug","rug"],
  trashcan: ["trash can","trash bin","wastebasket","waste basket","garbage can"],
  dollhouse: ["dollhouse","doll house","playhouse"],
  waterbottle: ["water bottle","sippy bottle"],
  spraybottle: ["spray bottle","squirt bottle"],
  juicebox: ["juice box","drink box"],
  baseballbat: ["baseball bat","foam bat"],
  bottlecap: ["bottle cap","cap lid"],
  cap: ["baseball cap","sun cap","cap"],
  baseball: ["baseball"],
  golfball: ["golf ball","golfball"],
  partyhat: ["party hat","birthday hat"],
  pencilcase: ["pencil case","pencil pouch","crayon box"],
  bookmark: ["bookmark","book mark"],
  muffintin: ["muffin tin","muffin tray","cupcake tin"],
  cupcake: ["cupcake","muffin"],
  cape: ["superhero cape","cape"],
  mask: ["party mask","superhero mask","costume mask","eye mask","mask"],
  tiara: ["tiara","princess crown"],
  swimring: ["swim ring","pool float","floatie","life ring","inner tube"],
  helmet: ["bike helmet","helmet"],
  stamp: ["rubber stamp","ink stamp","stamp"],
  ovenmitt: ["oven mitt","potholder","pot holder"],
  dustpan: ["dustpan","dust pan"],
  raincoat: ["raincoat","rain coat","rain jacket"],
  pinecone: ["pinecone","pine cone"],
  paperplate: ["paper plate","paper plates"],
  papertowel: ["paper towel","kitchen roll"],
  gluestick: ["glue stick","gluestick"],
  popsicle: ["popsicle stick","craft stick","lolly stick","popsicle"],
  rubberband: ["rubber band","elastic band"],
  pipecleaner: ["pipe cleaner","chenille stem"],
  cottonball: ["cotton ball","cotton wool"],
  pompom: ["pom pom","pom-pom","pompom"],
  yogurtcup: ["yogurt cup","yogurt tub","yogurt pot","yogurt"],
  tape: ["masking tape","painter tape","scotch tape","duct tape","craft tape","tape roll","tape","شريط لاصق"],
  jumprope: ["jump rope","skipping rope","jumprope","حبل قفز"],
  bowlingpin: ["bowling pin","skittle"],
  actionfigure: ["action figure","superhero toy","superhero"],
  magnifying: ["magnifying glass","magnifier","عدسة مكبرة"],
  walkietalkie: ["walkie talkie","walkie-talkie"],
  rubikscube: ["rubik cube","rubiks cube","puzzle cube","magic cube"],
  measuringcup: ["measuring cup","measuring jug"],
  cookiecutter: ["cookie cutter"],
  rollingpin: ["rolling pin"],
  wateringcan: ["watering can"],
  paintpalette: ["paint palette","palette"],
  paintbrush: ["makeup brush","paint brush","paintbrush","art brush","artist brush","watercolor brush","brushes"],
  paperclip: ["paper clip","paperclip"],
  sticky: ["sticky note","post it","post-it"],
  soccerball: ["soccer ball","football ball","soccer"],
  basketball: ["basketball","basket ball"],
  tennisball: ["tennis ball"],
  chesspiece: ["chess piece","chess pawn","pawn","chess"],
  piggybank: ["piggy bank","coin bank"],
  hairclip: ["hair clip","barrette","bobby pin"],
  lunchbox: ["lunch box","lunchbox","bento box"],
  skateboard: ["skateboard","skate board","لوح تزلج"],
  scooter: ["scooter","سكوتر"],
  bike: ["bicycle","bike","دراجة"],
  football: ["american football","football","rugby"],
  racket: ["tennis racket","badminton racket","racket","racquet","مضرب"],
  shovel: ["toy shovel","sand shovel","shovel","spade","مجرفة"],
  unicorn: ["unicorn","يونيكورن"],
  frog: ["toy frog","frog","ضفدع"],
  puppet: ["hand puppet","sock puppet","puppet","دمية يد"],
  tent: ["play tent","teepee","tent","خيمة"],
  pinwheel: ["pinwheel","wind spinner"],
  binoculars: ["binoculars","منظار"],
  stethoscope: ["stethoscope"],
  xylophone: ["xylophone","إكسيليفون"],
  tambourine: ["tambourine","دف"],
  maraca: ["maraca","shaker"],
  whistle: ["whistle","صفارة"],
  bell: ["hand bell","bell","جرس"],
  megaphone: ["megaphone","bullhorn"],
  spinner: ["fidget spinner","spinner"],
  popit: ["pop it","pop-it","fidget"],
  playdoh: ["play doh","play-doh","playdoh","playdough","clay","صلصال"],
  slime: ["slime","putty","سلايم"],
  checker: ["checker","checkers"],
  toothpaste: ["toothpaste","tooth paste","معجون أسنان"],
  shampoo: ["shampoo","lotion","شامبو"],
  scrunchie: ["scrunchie","hair tie"],
  watch: ["wrist watch","watch","ساعة يد"],
  belt: ["belt","حزام"],
  boots: ["rain boots","boots","boot","جزمة"],
  sweater: ["sweater","jumper","hoodie","jacket","سترة"],
  thermos: ["thermos","flask","tumbler"],
  colander: ["colander","strainer","sieve","مصفاة"],
  pot: ["cooking pot","saucepan","pot","قدر"],
  pan: ["frying pan","skillet","pan","مقلاة"],
  broom: ["hand broom","broom","مكنسة"],
  clipboard: ["clipboard"],
  folder: ["folder","binder","ملف"],
  calendar: ["calendar","تقويم"],
  compass: ["compass","بوصلة"],
  globe: ["globe","كرة أرضية"],
  beanbag: ["bean bag","beanbag"],
  clothespin: ["clothes pin","clothespin","clothes peg","wooden peg"],
  sunglasses: ["sun glasses","sunglasses","نظارة شمسية"],
  glasses: ["reading glasses","eyeglasses","glasses","نظارة"],
  airplane: ["paper airplane","airplane","aeroplane","plane","طائرة"],
  helicopter: ["helicopter","chopper","heli","مروحية","هليكوبتر"],
  glue: ["school glue","liquid glue","glue","صمغ","غراء"],
  straw: ["drinking straw","bendy straw","straw","مصاصة"],
  foil: ["aluminum foil","aluminium foil","tin foil","foil","قصدير"],
  string: ["twine","string","rope","cord","خيط"],
  cardboard: ["cardboard sheet","cardboard","كرتون"],
  notebook: ["spiral notebook","notebook","journal","دفتر"],
  pencil: ["pencil","قلم رصاص"],
  ruler: ["ruler","مسطرة"],
  eraser: ["eraser","rubber","ممحاة"],
  newspaper: ["newspaper","magazine","جريدة"],
  envelope: ["envelope","letter","ظرف"],
  tray: ["baking tray","serving tray","tray","صينية"],
  coaster: ["coaster"],
  pitcher: ["pitcher","jug","إبريق"],
  napkin: ["napkin","serviette","منديل"],
  spatula: ["spatula","ملعقة تقليب"],
  whisk: ["whisk","خفاقة"],
  funnel: ["funnel","قمع"],
  coin: ["coin","token","عملة"],
  key: ["key","مفتاح"],
  flashlight: ["flashlight","torch","مصباح"],
  blanket: ["blanket","quilt","throw","بطانية"],
  scarf: ["scarf","وشاح"],
  slipper: ["slipper","شبشب"],
  bag: ["tote bag","shopping bag","fabric bag","pouch"],
  hanger: ["clothes hanger","coat hanger","hanger","علاقة"],
  soap: ["soap bar","soap","صابون"],
  remote: ["tv remote","remote control","remote","ريموت"],
  boat: ["sailboat","toy boat","boat","ship","قارب"],
  rocket: ["toy rocket","rocket","صاروخ"],
  truck: ["toy truck","truck","شاحنة"],
  drum: ["toy drum","drum","طبل"],
  kite: ["kite","طائرة ورقية"],
  yoyo: ["yo-yo","yoyo"],
  domino: ["domino","dominoes","دومينو"],
  feather: ["feather","ريشة"],
  cone: ["traffic cone","play cone","plastic cone","cone","قمع"],
  paperball: ["paper ball","crumpled"],
  frisbee: ["frisbee","flying disc"],
  cd: ["old cd","cd","dvd","disc"],
  ring: ["stacking ring","stacking rings","ring"],
  tshirt: ["t-shirt","tshirt","shirt","قميص"],
  glove: ["glove","mitten","قفاز"],
  puzzle: ["puzzle","بازل","أحجية"],
  doll: ["doll","دمية"],
  robot: ["robot","روبوت"],
  train: ["train","قطار"],
  umbrella: ["umbrella","مظلة"],
  backpack: ["backpack","school bag","book bag","حقيبة"],
  basket: ["basket","سلة"],
  sponge: ["sponge","إسفنج"],
  toothbrush: ["toothbrush","فرشاة أسنان"],
  comb: ["comb","مشط"],
  hairbrush: ["hairbrush","hair brush","brush","فرشاة"],
  tissuebox: ["tissue","مناديل"],
  toiletroll: ["toilet roll","toilet paper","toilet paper roll","paper roll"],
  eggcarton: ["egg carton","egg box","كرتونة بيض"],
  jar: ["glass jar","candle jar","jar","برطمان"],
  lid: ["lid","غطاء"],
  hoop: ["hoop","hula","طوق"],
  cereal: ["cereal","حبوب"],
  milkcarton: ["chocolate milk","milk carton","milk jug","milk","حليب"],
  clock: ["clock","ساعة"],
  leaf: ["leaf","leaves","ورقة شجر"],
  stone: ["stone","rock","pebble","حجر"],
  flower: ["flower","وردة","زهرة"],
  shell: ["shell","صدفة"],
  crown: ["crown","تاج"],
  button: ["button","زر"],
  marker: ["marker","felt pen","قلم"],
  bow: ["bow","ribbon","شريطة"],
  castle: ["toy castle","castle"],
  plushbunny: ["stuffed bunny","plush bunny","bunny toy","bunny","rabbit"],
  plushcat: ["cat","stuffed cat","plush cat","kitty toy","kitten","kitty"],
  plushdog: ["dog","stuffed dog","plush dog","puppy toy","puppy","doggy"],
  top: ["spinning top","dreidel"],
  kaleidoscope: ["kaleidoscope"],
  jackbox: ["jack in the box","jack-in-the-box","pop up toy"],
  abacus: ["abacus","counting beads"],
  boardgame: ["chess board","chessboard","board game","game board"],
  telescope: ["telescope","spyglass"],
  camera: ["toy camera","camera"],
  guitar: ["toy guitar","ukulele","guitar"],
  piano: ["toy piano","music keyboard","piano keyboard","electric keyboard","piano"],
  recorder: ["recorder","toy flute","flute"],
  harmonica: ["harmonica"],
  triangle: ["music triangle","musical triangle","triangle"],
  microphone: ["microphone","mic"],
  headphones: ["headphones","headset"],
  shuttlecock: ["shuttlecock","badminton birdie","birdie"],
  pingpong: ["ping pong paddle","ping pong","table tennis"],
  goggles: ["swim goggles","swimming goggles","goggles"],
  rollerskate: ["roller skate","rollerblade","skate"],
  chalk: ["sidewalk chalk","chalk"],
  sticker: ["sticker sheet","stickers","sticker"],
  bead: ["craft beads","beads","bead"],
  googlyeye: ["googly eye","googly eyes","wiggle eye"],
  bubblewrap: ["bubble wrap"],
  calculator: ["calculator"],
  hourglass: ["hourglass","sand timer","egg timer","timer"],
  trophy: ["trophy","prize cup"],
  medal: ["medal","gold medal"],
  teapot: ["teapot"],
  ladle: ["soup ladle","ladle"],
  tongs: ["kitchen tongs","tongs"],
  cookie: ["chocolate chip cookie","chocolate cookie","cookie","biscuit"],
  donut: ["donut","doughnut"],
  carrot: ["carrot"],
  strawberry: ["strawberry"],
  watermelon: ["watermelon"],
  pajamas: ["pajamas","pyjamas","pjs"],
  beanie: ["knit hat","winter hat","beanie","toque"],
  shorts: ["shorts"],
  bracelet: ["friendship bracelet","bracelet"],
  mirror: ["hand mirror","mirror"],
  bandaid: ["band-aid","bandaid","bandage","plaster"],
  lamp: ["table lamp","desk lamp","lamp"],
  pictureframe: ["picture frame","photo frame","frame"],
  plant: ["potted plant","houseplant","plant","flowerpot"],
  controller: ["game controller","gamepad","controller"],
  map: ["treasure map","paper map","map"],
  acorn: ["acorn"],
  jenga: ["jenga","stacking tower","tower blocks"],
  tangram: ["tangram"],
  microscope: ["microscope"],
  gears: ["toy gears","gear set","gears","gear"],
  infinitycube: ["infinity cube"],
  pogostick: ["pogo stick","pogostick"],
  boomerang: ["boomerang"],
  easel: ["art easel","painting easel","easel"],
  whiteboard: ["whiteboard","dry erase board","dry-erase board"],
  fork: ["fork"],
  toaster: ["toaster"],
  microwave: ["microwave"],
  tupperware: ["tupperware","food container","storage container"],
  bread: ["bread","toast","loaf"],
  sandwich: ["sandwich"],
  cheese: ["cheese"],
  pizza: ["pizza"],
  grapes: ["grapes","grape"],
  pear: ["pear"],
  lemon: ["lemon"],
  stapler: ["desk stapler","stapler"],
  holepunch: ["hole punch","hole puncher"],
  protractor: ["protractor"],
  sequins: ["sequins","sequin"],
  wipes: ["wet wipes","baby wipes","wipes"],
  caddy: ["supply caddy","craft caddy","caddy"],
  bed: ["bed","mattress"],
  sofa: ["sofa","couch","loveseat"],
  chair: ["chair","stool"],
  curtain: ["curtain","curtains","drapes"],
  mop: ["mop"],
  detergent: ["laundry detergent","detergent"],
  hairdryer: ["hair dryer","blow dryer","hairdryer"],
  bathtub: ["bathtub","bath tub","tub"],
  tablet: ["learning tablet","kids tablet","tablet"],
  necklace: ["necklace"],
  purse: ["purse","handbag","clutch"],
  dress: ["dress","gown"],
  pants: ["pants","jeans","trousers"],
  headband: ["headband","hair band"],
  tractor: ["tractor"],
  submarine: ["submarine"],
  astronaut: ["astronaut","spaceman"],
  ufo: ["ufo","flying saucer","spaceship"],
  origami: ["origami"],
  snowsled: ["snow sled","sled","sleigh"],
  trampoline: ["trampoline"],
  marbles: ["marbles","marble"],
  windchime: ["wind chime","windchime"],
  apron: ["apron"],
  placemat: ["placemat","place mat"],
  vacuum: ["vacuum cleaner","vacuum"],
  mailbox: ["mailbox","letterbox"],
  birdhouse: ["birdhouse","bird house"],
  lantern: ["camping lantern","lantern"],
  mug: ["mug","coffee cup","tea cup","teacup"],
  sock: ["sock","جورب","شراب"],
  ball: ["ball","كرة"],
  book: ["book","notebook","كتاب","دفتر"],
  spoon: ["spoon","ملعقة"],
  bowl: ["glass bowl","bowl","وعاء","زبدية"],
  plate: ["plate","صحن"],
  pillow: ["pillow","cushion","وسادة","مخدة"],
  teddy: ["stuffed animal","stuffed bear","plush bear","teddy","stuffed","plush","soft toy","دبدوب","دمية"],
  block: ["block","cube","مكعب"],
  brick: ["lego","brick","ليغو"],
  paper: ["sheet of paper","paper","sticky note","ورق"],
  box: ["box","carton","صندوق","علبة"],
  bottle: ["bottle","زجاجة","قنينة"],
  toycar: ["toy car","car","truck","سيارة"],
  crayon: ["crayon"],
  shoe: ["shoe","slipper","sneaker","حذاء"],
  hat: ["top hat","sun hat","straw hat","hat","قبعة"],
  towel: ["dish cloth","washcloth","towel","napkin","منشفة"],
  duck: ["rubber duck","duck","بطة"],
  cards: ["playing card","cards","ورق اللعب"],
  dice: ["dice","die","نرد"],
  yarn: ["yarn","wool","صوف"],
  apple: ["apple","تفاح"],
  banana: ["banana","موز"],
  orange: ["orange","برتقال"],
  dinosaur: ["dinosaur","dino","ديناصور"],
  bucket: ["bucket","pail","دلو"],
  cup: ["paper cup","plastic cup","foam cup","cup","كوب"],
  bib: ["baby bib","bib","toddler bib","مريلة"],
  pacifier: ["pacifier","binky","dummy","soother","لهاية"],
  sippycup: ["sippy cup","toddler cup","baby cup"],
  rattle: ["baby rattle","rattle","shaker rattle"],
  highchair: ["high chair","highchair","baby chair"],
  crib: ["baby crib","crib","cot","cradle"],
  rockinghorse: ["rocking horse","wooden horse","pony toy"],
  shapebox: ["shape sorter","shape box","sorting cube"],
  stackingcups: ["stacking cups","nesting cups","cup tower"],
  woodenrainbow: ["wooden rainbow","rainbow stacker","waldorf rainbow"],
  beadmaze: ["bead maze","roller coaster toy","wire beads"],
  woodenwagon: ["toy wagon","wagon","pull wagon"],
  tricycle: ["tricycle","trike","kids trike"],
  sensorybottle: ["sensory bottle","calm down jar","glitter bottle"],
  busyboard: ["busy board","sensory board","activity board"],
  activitycube: ["activity cube","baby cube","learning cube"],
  softbook: ["cloth book","soft book","crinkle book"],
  playmat: ["play mat","foam mat","alphabet mat"],
  nestingdolls: ["nesting dolls","matryoshka","stacking dolls"],
  pushwalker: ["baby walker","push walker","walker toy"],
  flashcard: ["flashcard","flash card","word card","abc card"],
  countingbears: ["counting bears","math bears","sorting bears"],
  geoboard: ["geoboard","peg board","rubber band board"],
  tenframe: ["ten frame","math grid","number tray"],
  visualtimer: ["visual timer","classroom timer","time timer"],
  stickerchart: ["sticker chart","reward chart","star chart"],
  cubby: ["cubby","locker","school cubby","coat cubby"],
  lunchtray: ["lunch tray","cafeteria tray","divided plate"],
  chalkduster: ["board eraser","chalk duster","whiteboard eraser"],
  magnet: ["magnet","horseshoe magnet","fridge magnet"],
  testtube: ["test tube","science tube","lab tube"],
  beaker: ["beaker","science cup","science flask"],
  stopwatch: ["stopwatch","stop watch","race timer"],
  nametag: ["name tag","nametag","id badge","school badge"],
  weatherwheel: ["weather wheel","weather chart","weather board"],
  puppetstage: ["puppet theater","puppet stage","puppet show"],
  desk: ["school desk","study desk","desk"],
  constructionpaper: ["construction paper","colored paper","craft paper","art paper"],
  ladybug: ["ladybug","ladybird","bug","دعسوقة"],
  snail: ["snail","garden snail","حلزون"],
  caterpillar: ["caterpillar","bug worm","يرقة"],
  butterfly: ["butterfly","فراشة"],
  bee: ["bee","honey bee","bumblebee","نحلة"],
  sunflower: ["sunflower","big flower","دوار الشمس"],
  tulip: ["tulip","garden tulip"],
  mushroom: ["mushroom","toadstool","فطر"],
  wheelbarrow: ["wheelbarrow","garden cart","barrow"],
  trowel: ["garden trowel","trowel","hand shovel"],
  rake: ["garden rake","rake","leaf rake"],
  seedpacket: ["seed packet","seeds","flower seeds"],
  birdfeeder: ["bird feeder","birdfeeder"],
  swing: ["swing","playground swing","أرجوحة"],
  slide: ["slide","playground slide","زحليقة"],
  sandbox: ["sandbox","sand box","sandpit"],
  sandcastle: ["sandcastle","sand castle"],
  picnicbasket: ["picnic basket","picnic"],
  rainbow: ["rainbow","قوس قزح"],
  sun: ["sun","sunshine","شمس"],
  cloud: ["cloud","fluffy cloud","سحابة"],
  star: ["star","gold star","نجمة"],
  moon: ["moon","crescent moon","قمر"],
  blender: ["blender","smoothie maker","mixer jug"],
  kettle: ["kettle","electric kettle","water kettle","tea kettle"],
  fridge: ["fridge","refrigerator","freezer","ثلاجة"],
  washingmachine: ["washing machine","washer","laundry machine"],
  waffle: ["waffle","breakfast waffle"],
  pancake: ["pancake","pancakes","flapjack"],
  icecream: ["ice cream","ice cream cone","gelato","آيس كريم"],
  popcorn: ["popcorn","movie snack","فشار"],
  egg: ["egg","boiled egg","بيضة"],
  avocado: ["avocado","أفوكادو"],
  broccoli: ["broccoli","بروكلي"],
  tomato: ["tomato","طماطم"],
  corn: ["corn","corn on the cob","ذرة"],
  pumpkin: ["pumpkin","squash","يقطين"],
  pineapple: ["pineapple","أناناس"],
  cherry: ["cherry","cherries","كرز"],
  croissant: ["croissant","roll","pastry"],
  pretzel: ["pretzel","snack pretzel"],
  firstaidkit: ["first aid","first aid kit","doctor box"],
  thermometer: ["thermometer","temperature"],
  fan: ["fan","desk fan","cooling fan","مروحة"],
  lightbulb: ["light bulb","lightbulb","idea bulb"],
  doormat: ["doormat","welcome mat","door mat"],
  coatrack: ["coat rack","hat stand","coat stand"],
  parachute: ["play parachute","gym parachute","parachute"],
  ribbonwand: ["ribbon wand","dance ribbon","gym ribbon"],
  yogamat: ["yoga mat","exercise mat","gym mat"],
  steppingstone: ["stepping stone","stepping stones","balance stone"],
  tunnel: ["play tunnel","crawl tunnel","tunnel"],
  ringtoss: ["ring toss","quoits","peg toss"],
  basketballhoop: ["basketball hoop","hoop net","mini hoop"],
  goalnet: ["soccer goal","goal net","goalpost"],
  toyhammer: ["toy hammer","mallet","wooden hammer"],
  toywrench: ["toy wrench","wrench","spanner"],
  cashregister: ["cash register","toy register","shop till"],
  toyphone: ["toy phone","play phone","telephone"],
  shoppingbasket: ["shopping basket","grocery basket","market basket"],
  playkitchen: ["play kitchen","toy stove","pretend stove"],
  doctorbag: ["doctor kit","doctor bag","medical kit"],
  hopscotch: ["hopscotch","chalk game","jumping squares"],
  heels: ["heels","high heels","high heel","party shoes","dress shoes","heel","كعب"],
  kidshoe: ["kid shoe","kids shoe","small shoe","toddler shoe","baby shoe","mini shoe","little shoe","kids sneaker"]
};
// Emoji the AI might still send, and the drawing that replaces each one
var DRAWING_EMOJI = {
  "🧦": "sock", "⚽": "soccerball", "🏀": "basketball", "🎾": "tennisball", "⚾": "baseball", "🏐": "ball", "📕": "book", "📗": "book",
  "📘": "book", "📙": "book", "📚": "book", "📖": "book", "📓": "notebook", "🥄": "spoon", "🥣": "bowl", "🍽": "plate",
  "🧸": "teddy", "🧱": "brick", "📄": "paper", "📃": "paper", "📝": "paper", "📦": "box", "🧴": "bottle", "🍼": "bottle",
  "🚗": "toycar", "🚙": "toycar", "🏎": "racecar", "🚕": "toycar", "🖍": "crayon", "👟": "shoe", "👞": "shoe", "🥿": "shoe",
  "🧢": "cap", "👒": "hat", "🎩": "hat", "🦆": "duck", "🃏": "cards", "🎴": "cards", "🎲": "dice", "🧶": "yarn",
  "🍎": "apple", "🍏": "apple", "🍌": "banana", "🍊": "orange", "🦕": "dinosaur", "🦖": "dinosaur", "🪣": "bucket", "🥤": "cup",
  "☕": "mug", "🛹": "skateboard", "🛴": "scooter", "🚲": "bike", "🏈": "football", "🏸": "racket", "🎳": "bowlingpin", "🦄": "unicorn",
  "🐸": "frog", "⛺": "tent", "🪄": "magicwand", "🫧": "bubblewand", "🔍": "magnifying", "🔎": "magnifying", "🩺": "stethoscope", "🔔": "bell",
  "📣": "megaphone", "📢": "megaphone", "♟": "chesspiece", "🐷": "piggybank", "⌚": "watch", "👢": "boots", "🧥": "sweater", "🍱": "lunchbox",
  "🍳": "pan", "🍲": "pot", "🧹": "broom", "📋": "clipboard", "📁": "folder", "📎": "paperclip", "🖌": "paintbrush", "🎨": "paintpalette",
  "📅": "calendar", "🧭": "compass", "🌍": "globe", "🌎": "globe", "🌏": "globe", "🌐": "globe", "🚁": "helicopter", "✈️": "airplane",
  "✈": "airplane", "🛩": "airplane", "⛵": "boat", "🚢": "boat", "🚀": "rocket", "🚚": "truck", "🚛": "truck", "🥁": "drum",
  "🪁": "kite", "🪀": "yoyo", "🁢": "domino", "🪶": "feather", "💿": "cd", "📀": "cd", "✏️": "pencil", "✏": "pencil",
  "📏": "ruler", "📰": "newspaper", "✉️": "envelope", "✉": "envelope", "🪙": "coin", "🔑": "key", "🕶": "sunglasses", "👓": "glasses",
  "🔦": "flashlight", "🧣": "scarf", "🛍": "bag", "🧼": "soap", "📺": "remote", "🫗": "pitcher", "👕": "tshirt", "🧤": "glove",
  "🧩": "puzzle", "🪆": "doll", "🤖": "robot", "🚂": "train", "🚃": "train", "☂": "umbrella", "🌂": "umbrella", "🎒": "backpack",
  "🧺": "basket", "🧽": "sponge", "🪥": "toothbrush", "🧻": "toiletroll", "🫙": "jar", "🥏": "frisbee", "🥛": "milkcarton", "🕰": "clock",
  "⏰": "alarmclock", "🍃": "leaf", "🍂": "leaf", "🍁": "leaf", "🪨": "stone", "🌸": "flower", "🌼": "flower", "🌷": "flower",
  "🐚": "shell", "👑": "crown", "🎀": "bow", "🖊": "marker", "🏰": "castle", "🐰": "plushbunny", "🐱": "plushcat", "🐶": "plushdog",
  "🎭": "mask", "🎉": "partyhat", "🔭": "telescope", "📷": "camera", "🎸": "guitar", "🎹": "piano", "🎤": "microphone", "🎧": "headphones",
  "🏓": "pingpong", "🥽": "goggles", "🛼": "rollerskate", "⛑": "helmet", "🧮": "abacus", "⏳": "hourglass", "⌛": "hourglass", "🏆": "trophy",
  "🏅": "medal", "🥇": "medal", "🫖": "teapot", "🧃": "juicebox", "🍪": "cookie", "🧁": "cupcake", "🍩": "donut", "🥕": "carrot",
  "🍓": "strawberry", "🍉": "watermelon", "🩳": "shorts", "🪞": "mirror", "🩹": "bandaid", "💡": "lamp", "🪴": "plant", "🎮": "controller",
  "🗺": "map", "🌰": "acorn", "🌲": "pinecone", "🔖": "bookmark", "🔬": "microscope", "🪃": "boomerang", "🍴": "fork", "🍞": "bread",
  "🥪": "sandwich", "🧀": "cheese", "🍕": "pizza", "🍇": "grapes", "🍐": "pear", "🍋": "lemon", "🛏": "bed", "🛋": "sofa",
  "🪑": "chair", "🛁": "bathtub", "📱": "tablet", "📿": "necklace", "👛": "purse", "👗": "dress", "👖": "pants", "🧜": "mermaid",
  "🧚": "fairy", "🚌": "schoolbus", "🚒": "firetruck", "🚑": "ambulance", "🚜": "tractor", "🧑‍🚀": "astronaut", "🛸": "ufo", "🛷": "snowsled",
  "🎐": "windchime", "🪹": "birdhouse", "🏮": "lantern", "🛒": "shoppingcart", "📬": "mailbox", "🧲": "magnet", "🧪": "testtube", "⏱": "stopwatch",
  "🐞": "ladybug", "🐌": "snail", "🐛": "caterpillar", "🦋": "butterfly", "🐝": "bee", "🌻": "sunflower", "🍄": "mushroom", "🌈": "rainbow",
  "☀️": "sun", "🌞": "sun", "☁️": "cloud", "⭐": "star", "🌟": "star", "🌙": "moon", "🧇": "waffle", "🥞": "pancake",
  "🍦": "icecream", "🍨": "icecream", "🍿": "popcorn", "🥚": "egg", "🥑": "avocado", "🥦": "broccoli", "🍅": "tomato", "🌽": "corn",
  "🎃": "pumpkin", "🍍": "pineapple", "🍒": "cherry", "🥐": "croissant", "🥨": "pretzel", "🌡": "thermometer",
  "👠": "heels"
};
// Picks the drawing for one item: matches its name by longest whole-word phrase first.
// Only trusts the AI's drawing label if the name is empty or matches that drawing's words/key.
function findDrawingByName(name) {
  if (!name) return '';
  var bestKey = '';
  var bestLen = 0;
  for (var key in DRAWING_WORDS) {
    var list = DRAWING_WORDS[key];
    for (var w = 0; w < list.length; w++) {
      var word = list[w];
      var hit = false;
      if (/[a-z]/.test(word)) {
        var escaped = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        hit = new RegExp('\\b' + escaped + '(e?s)?\\b').test(name);
      } else {
        hit = name.indexOf(word) !== -1;
      }
      if (hit && word.length > bestLen) {
        bestLen = word.length;
        bestKey = key;
      }
    }
  }
  return bestKey;
}
function nameMatchesDrawing(name, key) {
  if (!name || !key) return false;
  var keyLow = key.toLowerCase();
  if (new RegExp('\\b' + keyLow.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(e?s)?\\b').test(name)) return true;
  var list = DRAWING_WORDS[key];
  if (!list) return false;
  for (var w = 0; w < list.length; w++) {
    var word = list[w];
    var hit = /[a-z]/.test(word)
      ? new RegExp('\\b' + word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(e?s)?\\b').test(name)
      : name.indexOf(word) !== -1;
    if (hit) return true;
  }
  return false;
}
function pickDrawing(raw) {
  var name = typeof raw.name === 'string' ? raw.name.toLowerCase().trim() : '';
  var byName = findDrawingByName(name);
  if (byName && ANIMATION_DRAWINGS[byName] !== undefined) return byName;
  if (typeof raw.drawing === 'string' && ANIMATION_DRAWINGS[raw.drawing] !== undefined) {
    if (!name || nameMatchesDrawing(name, raw.drawing)) return raw.drawing;
    return '';
  }
  return '';
}
// ----- Any other object: the AI describes it with a few simple shapes, and we draw them in our style -----
// The AI only sends numbers and colour names (never pictures or code). Every number is checked and kept
// inside the 100 x 100 box, and every colour comes from our own soft Kidventure colours.
var SHAPE_COLORS = {
  pink: '#F8B9D5', blue: '#A9D9FA', green: '#A7E8C6', yellow: '#FFE58F', purple: '#DCC6F5', orange: '#FFD0A8',
  red: '#FF9F9F', brown: '#D9A066', white: '#FFFFFF', grey: '#C7C1DA', dark: '#514168', skin: '#F2D2A9',
  darkpink: '#FF8CB8', darkblue: '#7FB7EE', darkgreen: '#6CC46A', gold: '#F2B640'
};
var SHAPE_COLOR_NAMES = Object.keys(SHAPE_COLORS);
var MAX_SHAPES = 10;
function shapeNumber(value, low, high) {
  var n = Number(value);
  if (!isFinite(n)) return null;
  return Math.round(Math.max(low, Math.min(high, n)) * 10) / 10;
}
function shapePoints(list, min, max) {
  if (!Array.isArray(list) || list.length < min) return null;
  var out = [];
  for (var i = 0; i < list.length && i < max; i++) {
    var pt = list[i];
    if (!Array.isArray(pt)) return null;
    var x = shapeNumber(pt[0], 0, 100), y = shapeNumber(pt[1], 0, 100);
    if (x === null || y === null) return null;
    out.push([x, y]);
  }
  return out;
}
// Returns a clean list of shapes, or null if there is nothing we can draw
// max: how many shapes to keep (10 unless a page asks for a more detailed drawing)
// Everyday things the AI can ask for by name: we build each one from our own shapes, so a cup looks like a cup and a
// sock like a sock. x, y is the top-left corner; w, h the size; color2 is a second colour, only if the real thing has one.
var KIT_THINGS = ['cup', 'sock', 'tube', 'box', 'ball', 'plate', 'bowl', 'bottle'];
function expandKitShapes(raw) {
  var out = [];
  raw.slice(0, 48).forEach(function (r) {
    if (!r || KIT_THINGS.indexOf(r.s) === -1) { out.push(r); return; }
    var x = shapeNumber(r.x, 0, 97), y = shapeNumber(r.y, 0, 97), w = shapeNumber(r.w, 3, 100), h = shapeNumber(r.h, 3, 100);
    if (x === null || y === null || w === null || h === null) return;
    w = Math.min(w, 100 - x); h = Math.min(h, 100 - y);
    var cardboard = r.s === 'tube' || r.s === 'box';
    var color = SHAPE_COLORS[r.color] ? r.color : (cardboard ? 'brown' : 'white');
    var second = SHAPE_COLORS[r.color2] && r.color2 !== color ? r.color2 : '';
    var open = ['up', 'down', 'left', 'right'].indexOf(r.open) !== -1 ? r.open : (r.s === 'cup' || r.s === 'bowl' ? 'up' : (w > h ? 'right' : 'up'));
    var side = open === 'left' || open === 'right';
    function at(px, py) { return [x + w * px, y + h * py]; }
    // across: 0 to 1 over the thing; along: 0 at its open (or top) end, 1 at its bottom. It turns with "open".
    function turn(across, along) {
      return open === 'up' ? at(across, along) : open === 'down' ? at(across, 1 - along) : open === 'left' ? at(along, across) : at(1 - along, across);
    }
    function poly(fill, points) { out.push({ s: 'poly', color: fill, points: points }); }
    function oval(fill, across, along, rAcross, rAlong) {
      var c = turn(across, along);
      out.push({ s: 'ellipse', color: fill, x: c[0], y: c[1], rx: w * (side ? rAlong : rAcross), ry: h * (side ? rAcross : rAlong) });
    }
    if (r.s === 'cup') {
      poly(color, [turn(0.02, 0.07), turn(0.98, 0.07), turn(0.82, 1), turn(0.18, 1)]);
      if (second) poly(second, [turn(0.09, 0.42), turn(0.91, 0.42), turn(0.87, 0.66), turn(0.13, 0.66)]);
      oval(open === 'down' ? color : 'grey', 0.5, 0.07, 0.5, 0.07);
    } else if (r.s === 'bowl') {
      poly(color, [turn(0, 0.14), turn(1, 0.14), turn(0.93, 0.52), turn(0.76, 0.85), turn(0.64, 1), turn(0.36, 1), turn(0.24, 0.85), turn(0.07, 0.52)]);
      oval(open === 'down' ? color : (second || 'grey'), 0.5, 0.14, 0.5, 0.14);
    } else if (r.s === 'bottle') {
      poly(color, [turn(0.34, 0.1), turn(0.66, 0.1), turn(0.68, 0.24), turn(0.98, 0.38), turn(0.98, 0.97), turn(0.9, 1), turn(0.1, 1), turn(0.02, 0.97), turn(0.02, 0.38), turn(0.32, 0.24)]);
      poly(second || 'darkblue', [turn(0.28, 0), turn(0.72, 0), turn(0.72, 0.11), turn(0.28, 0.11)]);
    } else if (r.s === 'tube') {
      out.push({ s: 'rect', color: color, x: x, y: y, w: w, h: h, round: 1 });
      oval('dark', 0.5, 0.08, 0.5, 0.08);
    } else if (r.s === 'plate') {
      out.push({ s: 'ellipse', color: color, x: x + w / 2, y: y + h / 2, rx: w / 2, ry: h / 2 });
      out.push({ s: 'ellipse', color: second || color, x: x + w / 2, y: y + h / 2, rx: w * 0.34, ry: h * 0.34 });
    } else if (r.s === 'ball') {
      out.push({ s: 'ellipse', color: color, x: x + w / 2, y: y + h / 2, rx: w / 2, ry: h / 2 });
      if (second) poly(second, [at(0.03, 0.4), at(0.5, 0.5), at(0.97, 0.4), at(0.97, 0.6), at(0.5, 0.7), at(0.03, 0.6)]);
    } else if (r.s === 'sock') {
      poly(color, [at(0.12, 0.12), at(0.56, 0.12), at(0.56, 0.52), at(0.86, 0.62), at(1, 0.78), at(0.94, 0.96), at(0.72, 1), at(0.3, 0.96), at(0.12, 0.8)]);
      if (second) poly(second, [at(0.8, 0.6), at(1, 0.78), at(0.94, 0.96), at(0.74, 1)]);
      out.push({ s: 'rect', color: second || color, x: x + w * 0.07, y: y, w: w * 0.54, h: h * 0.2, round: 2 });
    } else {
      poly(color === 'brown' ? 'skin' : color, [at(0, 0.2), at(0.16, 0), at(1, 0), at(0.84, 0.2)]);
      poly(color, [at(0.84, 0.2), at(1, 0), at(1, 0.8), at(0.84, 1)]);
      out.push({ s: 'rect', color: color, x: x, y: y + h * 0.2, w: w * 0.84, h: h * 0.8, round: 1 });
    }
  });
  return out;
}
function cleanShapes(raw, max) {
  if (!Array.isArray(raw)) return null;
  raw = expandKitShapes(raw);
  var limit = typeof max === 'number' && max > 0 && max <= 48 ? max : MAX_SHAPES;
  var shapes = [];
  for (var i = 0; i < raw.length && shapes.length < limit; i++) {
    var r = raw[i] || {};
    var color = SHAPE_COLORS[r.color] ? r.color : 'grey';
    var shape = null;
    if (r.s === 'circle') {
      var cx = shapeNumber(r.x, 0, 100), cy = shapeNumber(r.y, 0, 100), rad = shapeNumber(r.r, 1, 50);
      if (cx !== null && cy !== null && rad !== null) shape = { s: 'circle', x: cx, y: cy, r: rad };
    } else if (r.s === 'ellipse') {
      var ex = shapeNumber(r.x, 0, 100), ey = shapeNumber(r.y, 0, 100), rx = shapeNumber(r.rx, 1, 50), ry = shapeNumber(r.ry, 1, 50);
      if (ex !== null && ey !== null && rx !== null && ry !== null) shape = { s: 'ellipse', x: ex, y: ey, rx: rx, ry: ry };
    } else if (r.s === 'rect') {
      var x = shapeNumber(r.x, 0, 100), y = shapeNumber(r.y, 0, 100), w = shapeNumber(r.w, 1, 100), h = shapeNumber(r.h, 1, 100);
      if (x !== null && y !== null && w !== null && h !== null) shape = { s: 'rect', x: x, y: y, w: Math.min(w, 100 - x), h: Math.min(h, 100 - y), round: shapeNumber(r.round, 0, 30) || 4 };
    } else if (r.s === 'poly') {
      var pts = shapePoints(r.points, 3, 20);
      if (pts) shape = { s: 'poly', points: pts };
    } else if (r.s === 'line') {
      var lpts = shapePoints(r.points, 2, 10);
      if (lpts) shape = { s: 'line', points: lpts, width: shapeNumber(r.width, 2, 8) || 4 };
    }
    else if (r.s === 'pic' && typeof r.key === 'string' && Object.prototype.hasOwnProperty.call(ANIMATION_DRAWINGS, r.key)) {
      // one of our own drawings, at this spot in the picture
      var px = shapeNumber(r.x, 0, 100), py = shapeNumber(r.y, 0, 100), pw = shapeNumber(r.w, 3, 100), ph = shapeNumber(r.h, 3, 100);
      if (px !== null && py !== null && pw !== null && ph !== null) shape = { s: 'pic', key: r.key, tint: SHAPE_COLORS[r.tint] ? r.tint : '', x: px, y: py, w: Math.min(pw, 100 - px), h: Math.min(ph, 100 - py) };
    }
    if (shape) { shape.color = color; shapes.push(shape); }
  }
  return shapes.length >= 1 ? shapes : null;
}
// The box around a list of shapes: [left, top, right, bottom]
function shapesBox(shapes) {
  var box = [100, 100, 0, 0];
  function grow(x1, y1, x2, y2) { box = [Math.min(box[0], x1), Math.min(box[1], y1), Math.max(box[2], x2), Math.max(box[3], y2)]; }
  shapes.forEach(function (sh) {
    if (sh.s === 'circle') grow(sh.x - sh.r, sh.y - sh.r, sh.x + sh.r, sh.y + sh.r);
    else if (sh.s === 'ellipse') grow(sh.x - sh.rx, sh.y - sh.ry, sh.x + sh.rx, sh.y + sh.ry);
    else if (sh.s === 'rect' || sh.s === 'pic') grow(sh.x, sh.y, sh.x + sh.w, sh.y + sh.h);
    else sh.points.forEach(function (p) { grow(p[0], p[1], p[0], p[1]); });
  });
  return box;
}
// Draws the clean shapes in our style. To make every drawing look tidy, whatever the AI sent:
// it is centred and made big enough to fill the space, it stands on the floor, the purple outline stays
// the same thickness, and the biggest light part gets a little white shine like our hand-made drawings.
// How big a ready drawing really is inside its 100 x 100 square: [x, y, w, h], without its shadow
var drawingBoxes = {};
function drawingArt(key) { return ANIMATION_DRAWINGS[key].replace(/^<ellipse [^>]*opacity="\.1\d"\/>/, ''); }
function drawingBox(key) {
  if (drawingBoxes[key]) return drawingBoxes[key];
  var box = [8, 8, 84, 84];
  try {
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 100 100');
    svg.setAttribute('style', 'position:absolute;left:-999px;top:0;width:100px;height:100px;visibility:hidden');
    svg.innerHTML = '<g>' + drawingArt(key) + '</g>';
    document.body.appendChild(svg);
    var b = svg.firstChild.getBBox(), main = '', most = 0;
    Array.prototype.forEach.call(svg.querySelectorAll('[fill]'), function (el) {
      var fill = el.getAttribute('fill'), r = el.getBBox();
      if (/^#/.test(fill) && fill !== '#514168' && r.width * r.height > most) { most = r.width * r.height; main = fill; }
    });
    svg.remove();
    if (b.width > 5 && b.height > 5) box = [b.x - 1.5, b.y - 1.5, b.width + 3, b.height + 3];
    box.main = main;
  } catch (err) { return box; }
  drawingBoxes[key] = box;
  return box;
}
// A ready drawing in the middle of its spot: about as big as the real thing, and never stretched
// The real colour of the thing goes on the biggest part of our drawing (a white palette, a red car)
var DRAWING_TINTS = ['paintpalette', 'teddy', 'plushbunny', 'plushcat', 'plushdog', 'cup', 'mug', 'bowl', 'bottle', 'waterbottle', 'toycar', 'racecar', 'umbrella', 'chair', 'sofa', 'boots', 'shoe', 'hat', 'cap', 'beanie', 'backpack', 'bag', 'purse',
  'suitcase', 'wallet', 'book', 'notebook', 'binder', 'folder', 'tshirt', 'sweater', 'dress', 'pants', 'shorts', 'skirt', 'tie', 'scarf', 'cloth', 'towel', 'blanket', 'pillow', 'sock', 'bucket', 'lunchbox', 'pencilcase',
  'plate', 'tray', 'vase', 'dinosaur', 'crayon', 'marker', 'pen', 'highlighter', 'gift', 'box', 'block', 'ball', 'truck', 'boat', 'train', 'bike', 'scooter', 'sandals', 'candle', 'plasticbox', 'toothbrush', 'glove', 'desk', 'table', 'tupperware', 'speaker'];
var DRAWING_TINT_COLORS = { pink: '#FFB3D6', blue: '#8CC8F7', green: '#8FDDA8', yellow: '#FFE066', purple: '#C9B0F2', orange: '#FFB066', red: '#FF8D8D', brown: '#D9A066', white: '#FFFFFF', grey: '#DCD6EC', dark: '#A394C4', skin: '#F6D8B4' };
function paintedArt(sh) {
  var art = drawingArt(sh.key), box = drawingBox(sh.key), main = drawingBoxes[sh.key] && drawingBoxes[sh.key].main, color = DRAWING_TINT_COLORS[sh.tint] || SHAPE_COLORS[sh.tint];
  if (!box || !main || !color || DRAWING_TINTS.indexOf(sh.key) === -1) return art;
  return art.split('fill="' + main + '"').join('fill="' + color + '"');
}
function drawPicPart(sh) {
  var b = drawingBox(sh.key);
  var size = Math.min(Math.sqrt(sh.w * sh.h / (b[2] * b[3])), 1.25 * sh.w / b[2], 1.25 * sh.h / b[3]);
  var x = sh.x + sh.w / 2 - (b[0] + b[2] / 2) * size, y = sh.y + sh.h / 2 - (b[1] + b[3] / 2) * size;
  return '<g transform="translate(' + x.toFixed(2) + ' ' + y.toFixed(2) + ') scale(' + size.toFixed(3) + ')">' + paintedArt(sh) + '</g>';
}
var SHAPE_LIGHT = ['pink', 'blue', 'green', 'yellow', 'purple', 'orange', 'red', 'brown', 'grey', 'skin'];
function drawShapesSvg(shapes) {
  var box = shapesBox(shapes);
  var w = Math.max(4, box[2] - box[0]), h = Math.max(4, box[3] - box[1]);
  var scale = Math.min(76 / w, 76 / h, 5.5);               // fill the space cleanly with breathing room around every edge
  var dx = 50 - (box[0] + w / 2) * scale, dy = 92 - box[3] * scale; // centred, standing cleanly on the floor
  var mainInk = 'stroke="#514168" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"';
  var detailInk = 'stroke="#514168" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"';
  var body = '';
  var biggest = null, biggestArea = 0;
  shapes.forEach(function (sh) {
    var fill = SHAPE_COLORS[sh.color];
    var pts = sh.points ? sh.points.map(function (p) { return p[0] + ',' + p[1]; }).join(' ') : '';
    var area = sh.s === 'pic' ? 0 : sh.s === 'circle' ? 3.14 * sh.r * sh.r : sh.s === 'ellipse' ? 3.14 * sh.rx * sh.ry : sh.s === 'rect' ? sh.w * sh.h : sh.s === 'poly' ? 240 : 0;
    var ink = area > 0 && area < 180 ? detailInk : mainInk;
    if (area > biggestArea && SHAPE_LIGHT.indexOf(sh.color) !== -1) { biggest = sh; biggestArea = area; }
    if (sh.s === 'pic') { body += drawPicPart(sh); return; }
    if (sh.s === 'circle') body += '<circle cx="' + sh.x + '" cy="' + sh.y + '" r="' + sh.r + '" fill="' + fill + '" ' + ink + '/>';
    else if (sh.s === 'ellipse') body += '<ellipse cx="' + sh.x + '" cy="' + sh.y + '" rx="' + sh.rx + '" ry="' + sh.ry + '" fill="' + fill + '" ' + ink + '/>';
    else if (sh.s === 'rect') body += '<rect x="' + sh.x + '" y="' + sh.y + '" width="' + sh.w + '" height="' + sh.h + '" rx="' + sh.round + '" fill="' + fill + '" ' + ink + '/>';
    else if (sh.s === 'poly') body += '<polygon points="' + pts + '" fill="' + fill + '" ' + ink + '/>';
    else if (sh.s === 'line') body += '<polyline points="' + pts + '" fill="none" stroke="' + fill + '" stroke-width="' + (sh.width * Math.min(scale, 1.5)) + '" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>';
  });
  // the shine: a short white curve on the top-left of the biggest light shape (drawn just after it would be hidden, so on top of all)
  var shine = '';
  if (biggest) {
    var cx = biggest.s === 'rect' ? biggest.x + biggest.w / 2 : biggest.x, cy = biggest.s === 'rect' ? biggest.y + biggest.h / 2 : biggest.y;
    var rx = biggest.s === 'circle' ? biggest.r : biggest.s === 'ellipse' ? biggest.rx : biggest.w / 2;
    var ry = biggest.s === 'circle' ? biggest.r : biggest.s === 'ellipse' ? biggest.ry : biggest.h / 2;
    if (rx * scale > 10 && ry * scale > 10) {
      var x1 = cx - rx * 0.62, y1 = cy - ry * 0.2, x2 = cx - rx * 0.25, y2 = cy - ry * 0.62;
      shine = '<path d="M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + 'Q' + (cx - rx * 0.6).toFixed(1) + ' ' + (cy - ry * 0.6).toFixed(1) + ' ' + x2.toFixed(1) + ' ' + y2.toFixed(1) + '" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity=".75" vector-effect="non-scaling-stroke"/>';
    }
  }
  var shadow = '<ellipse cx="50" cy="96" rx="' + Math.min(44, w * scale / 2 + 4).toFixed(1) + '" ry="4" fill="#514168" opacity=".15"/>';
  return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + shadow +
    '<g transform="translate(' + dx.toFixed(1) + ' ' + dy.toFixed(1) + ') scale(' + scale.toFixed(3) + ')">' + body + shine + '</g></svg>';
}
// The emoji sticker (the last choice): a soft colour picked from the emoji, so stickers are not all white
var STICKER_COLORS = ['#FFF3D6', '#FDE2EE', '#E2F3FD', '#E4F8EC', '#EFE6FB', '#FFE9D9'];
function stickerColor(emoji) {
  var n = 0;
  for (var i = 0; i < emoji.length; i++) n = n + emoji.charCodeAt(i);
  return STICKER_COLORS[n % STICKER_COLORS.length];
}
// The last backup: the object's emoji on a round cartoon sticker. It is all one SVG, so the emoji is always
// the right size for the sticker, with our purple outline, a soft shadow and a little white shine.
// The emoji is put in as text (textContent rules: & < > are escaped), never as markup.
function drawStickerSvg(emoji) {
  var safe = String(emoji).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + DRAW_SHADOW +
    '<circle cx="50" cy="50" r="42" fill="' + stickerColor(emoji) + '" ' + DRAW_INK + '/>' +
    '<circle cx="50" cy="50" r="34" fill="#FFFFFF" opacity=".55"/>' +
    '<path d="M22 36q6-12 18-16" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>' +
    '<text x="50" y="52" text-anchor="middle" dominant-baseline="central" font-size="44">' + safe + '</text></svg>';
}
function drawObjectSvg(key) {
  return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + ANIMATION_DRAWINGS[key] + '</svg>';
}

// ===== Cartoon backgrounds =====
// Three backgrounds the children can pick on the "Who's playing?" screen. Every piece is a small
// drawing in the same style as the rest of Kidventure (purple ink outlines, soft pastel colours).
// Pieces that stand on the ground are placed from the bottom, so they always sit on the floor.

var ANIMATION_SCENES = ['playroom', 'garden', 'night'];
var ANIMATION_SCENE_NAMES = { playroom: 'Playroom', garden: 'Garden', night: 'Starry Night' };
var SCENE_INK = '#514168';

function sceneSvg(viewBox, body) {
  return '<svg viewBox="' + viewBox + '" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + body + '</svg>';
}

var SCENE_PIECES = {
  // A window with a sunny sky, draped pink curtains with yellow tie-backs and a frilly top
  window: sceneSvg('0 0 140 104',
    '<rect x="30" y="12" width="80" height="74" rx="8" fill="#FFFFFF" stroke="' + SCENE_INK + '" stroke-width="3.5"/>' +
    '<rect x="37" y="19" width="66" height="60" rx="4" fill="#CDEBFF"/>' +
    '<circle class="window-sun" cx="86" cy="36" r="9" fill="#FFE066" stroke="' + SCENE_INK + '" stroke-width="2.5"/>' +
    '<path class="window-cloud" d="M44 62a7 7 0 0 1 12-5a8 8 0 0 1 15 3a5 5 0 0 1 0 10H47a5 5 0 0 1-3-8z" fill="#FFFFFF" stroke="' + SCENE_INK + '" stroke-width="2.5"/>' +
    '<path d="M37 49H103M70 19V79" stroke="' + SCENE_INK + '" stroke-width="3"/>' +
    '<rect x="26" y="84" width="88" height="7" rx="3" fill="#FFFFFF" stroke="' + SCENE_INK + '" stroke-width="3"/>' +
    '<g class="curtain curtain-left">' +
    '<path d="M18 10C18 40 30 52 22 98H8C14 60 6 40 10 10Z" fill="#F8B9D5" stroke="' + SCENE_INK + '" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M14 18C15 40 20 56 16 94" stroke="#F49AB8" stroke-width="3" fill="none" stroke-linecap="round"/>' +
    '<rect class="tieback" x="8" y="54" width="22" height="7" rx="3.5" fill="#FFE066" stroke="' + SCENE_INK + '" stroke-width="2.5"/></g>' +
    '<g class="curtain curtain-right">' +
    '<path d="M122 10C122 40 110 52 118 98H132C126 60 134 40 130 10Z" fill="#F8B9D5" stroke="' + SCENE_INK + '" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M126 18C125 40 120 56 124 94" stroke="#F49AB8" stroke-width="3" fill="none" stroke-linecap="round"/>' +
    '<rect class="tieback" x="110" y="54" width="22" height="7" rx="3.5" fill="#FFE066" stroke="' + SCENE_INK + '" stroke-width="2.5"/></g>' +
    '<path d="M4 6H136" stroke="#C99A6E" stroke-width="5" stroke-linecap="round"/>' +
    '<circle cx="5" cy="6" r="4.5" fill="#FFE066" stroke="' + SCENE_INK + '" stroke-width="2.5"/><circle cx="135" cy="6" r="4.5" fill="#FFE066" stroke="' + SCENE_INK + '" stroke-width="2.5"/>' +
    '<path d="M8 8Q16 22 24 8Q32 22 40 8Q48 22 56 8Q64 22 72 8Q80 22 88 8Q96 22 104 8Q112 22 120 8Q128 22 134 8V6H8Z" fill="#FFD3E6" stroke="' + SCENE_INK + '" stroke-width="2.5" stroke-linejoin="round"/>'),

  // A wooden bookcase with two shelves of chunky books, a little plant and a star
  bookcase: sceneSvg('0 0 90 112',
    '<rect x="4" y="6" width="82" height="102" rx="6" fill="#C99A6E" stroke="' + SCENE_INK + '" stroke-width="3.5"/>' +
    '<rect x="11" y="13" width="68" height="40" rx="3" fill="#B07A4F"/>' +
    '<rect x="11" y="60" width="68" height="40" rx="3" fill="#B07A4F"/>' +
    '<path d="M8 55H82M8 102H82" stroke="' + SCENE_INK + '" stroke-width="3"/>' +
    '<rect x="14" y="22" width="11" height="31" rx="2" fill="#A7E8C6" stroke="' + SCENE_INK + '" stroke-width="2.5"/><path d="M14 28H25M14 46H25" stroke="#FFFFFF" stroke-width="2"/>' +
    '<rect x="26" y="18" width="12" height="35" rx="2" fill="#DCC6F5" stroke="' + SCENE_INK + '" stroke-width="2.5"/><path d="M26 24H38M26 47H38" stroke="#FFFFFF" stroke-width="2"/>' +
    '<rect x="39" y="25" width="10" height="28" rx="2" fill="#FFE066" stroke="' + SCENE_INK + '" stroke-width="2.5"/>' +
    '<g transform="rotate(16 52 53)"><rect class="book-wiggle" x="52" y="22" width="11" height="31" rx="2" fill="#F8B9D5" stroke="' + SCENE_INK + '" stroke-width="2.5"/></g>' +
    '<path d="M70 53V44h7v9" fill="#F6B567" stroke="' + SCENE_INK + '" stroke-width="2.5"/><path d="M73 44C69 36 72 33 73 30C75 34 78 37 73 44Z" fill="#7FD3A6" stroke="' + SCENE_INK + '" stroke-width="2"/>' +
    '<rect x="15" y="80" width="26" height="20" rx="3" fill="#A9D9FA" stroke="' + SCENE_INK + '" stroke-width="2.5"/><path d="M15 87H41" stroke="#FFFFFF" stroke-width="2.5"/>' +
    '<rect x="43" y="70" width="11" height="30" rx="2" fill="#FFD8BC" stroke="' + SCENE_INK + '" stroke-width="2.5"/>' +
    '<rect x="55" y="74" width="10" height="26" rx="2" fill="#A7E8C6" stroke="' + SCENE_INK + '" stroke-width="2.5"/>' +
    '<path d="M72 86l2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5-3.6-3.5 5-.7z" fill="#FFE066" stroke="' + SCENE_INK + '" stroke-width="2" stroke-linejoin="round"/>' +
    '<rect x="2" y="2" width="86" height="8" rx="3" fill="#D9AE82" stroke="' + SCENE_INK + '" stroke-width="3"/>'),

  // A potted plant: a patterned pot, big leafy plant and two pink flowers
  plant: sceneSvg('0 0 70 100',
    '<path d="M35 62C14 54 6 36 12 22C24 30 30 44 35 62Z" fill="#7FD3A6" stroke="' + SCENE_INK + '" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M35 62C56 54 64 36 58 22C46 30 40 44 35 62Z" fill="#A7E8C6" stroke="' + SCENE_INK + '" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M35 62C26 44 28 22 35 6C42 22 44 44 35 62Z" fill="#8FD9B3" stroke="' + SCENE_INK + '" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M35 58V14M35 60L18 32M35 60L52 32" stroke="#5FBF8C" stroke-width="2" stroke-linecap="round"/>' +
    '<g stroke="' + SCENE_INK + '" stroke-width="2"><circle cx="15" cy="22" r="6" fill="#F49AB8"/><circle cx="15" cy="22" r="2.4" fill="#FFE066"/><circle cx="56" cy="20" r="6" fill="#FFB3CF"/><circle cx="56" cy="20" r="2.4" fill="#FFE066"/></g>' +
    '<path d="M14 62H56L51 96H19Z" fill="#FFB98A" stroke="' + SCENE_INK + '" stroke-width="3.5" stroke-linejoin="round"/>' +
    '<rect x="10" y="58" width="50" height="10" rx="4" fill="#F6A06B" stroke="' + SCENE_INK + '" stroke-width="3"/>' +
    '<path d="M18 78L24 72L30 78L36 72L42 78L48 72L53 77" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linejoin="round"/>' +
    '<g fill="#FFFFFF"><circle cx="26" cy="88" r="2"/><circle cx="35" cy="88" r="2"/><circle cx="44" cy="88" r="2"/></g>'),

  // A gold picture frame with a little tree and sun
  frame: sceneSvg('0 0 60 72',
    '<rect x="3" y="3" width="54" height="66" rx="6" fill="#FFE58F" stroke="' + SCENE_INK + '" stroke-width="3.5"/>' +
    '<rect x="10" y="10" width="40" height="52" rx="3" fill="#E3F3FE" stroke="' + SCENE_INK + '" stroke-width="2.5"/>' +
    '<rect x="10" y="48" width="40" height="14" fill="#BDECC0"/>' +
    '<circle cx="42" cy="19" r="5" fill="#FFE066" stroke="' + SCENE_INK + '" stroke-width="2"/>' +
    '<rect x="27" y="36" width="6" height="16" fill="#C99A6E" stroke="' + SCENE_INK + '" stroke-width="2"/>' +
    '<circle cx="30" cy="31" r="11" fill="#7FD3A6" stroke="' + SCENE_INK + '" stroke-width="2.5"/>' +
    '<circle cx="26" cy="29" r="2" fill="#F49AB8"/><circle cx="34" cy="33" r="2" fill="#F49AB8"/>' +
    '<rect x="10" y="10" width="40" height="52" rx="3" fill="none" stroke="' + SCENE_INK + '" stroke-width="2.5"/>'),

  // Garden pieces
  sun: sceneSvg('0 0 60 60',
    '<g stroke="#F6B567" stroke-width="4" stroke-linecap="round"><path d="M30 3V11M30 49V57M3 30H11M49 30H57M11 11L17 17M43 43L49 49M49 11L43 17M17 43L11 49"/></g>' +
    '<circle cx="30" cy="30" r="15" fill="#FFE066" stroke="' + SCENE_INK + '" stroke-width="3"/>' +
    '<g class="sun-face">' +
    '<path d="M24 32Q30 37 36 32" fill="none" stroke="' + SCENE_INK + '" stroke-width="2.5" stroke-linecap="round"/><circle cx="25" cy="27" r="1.8" fill="' + SCENE_INK + '"/><circle cx="35" cy="27" r="1.8" fill="' + SCENE_INK + '"/></g>'),
  cloud: sceneSvg('0 0 80 40',
    '<path d="M14 34A12 12 0 0 1 18 12A15 15 0 0 1 44 8A13 13 0 0 1 66 16A10 10 0 0 1 68 34Z" fill="#FFFFFF" stroke="' + SCENE_INK + '" stroke-width="3" stroke-linejoin="round"/>'),
  hills: sceneSvg('0 0 200 40',
    '<path d="M0 40V22C30 4 60 6 90 22C120 6 160 2 200 20V40Z" fill="#CDEFD0" stroke="' + SCENE_INK + '" stroke-width="2.5" stroke-linejoin="round"/>'),
  appleTree: sceneSvg('0 0 80 110',
    '<path d="M34 108V62H46V108" fill="#C99A6E" stroke="' + SCENE_INK + '" stroke-width="3.5" stroke-linejoin="round"/>' +
    '<path d="M40 74L28 62M40 70L52 60" stroke="' + SCENE_INK + '" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M14 58A20 20 0 0 1 16 22A26 26 0 0 1 64 22A20 20 0 0 1 66 58Z" fill="#7FD3A6" stroke="' + SCENE_INK + '" stroke-width="3.5" stroke-linejoin="round"/>' +
    '<g fill="#F49AB8" stroke="' + SCENE_INK + '" stroke-width="2"><circle class="apple" cx="28" cy="36" r="4.5"/><circle class="apple" cx="50" cy="30" r="4.5"/><circle class="apple" cx="56" cy="46" r="4.5"/><circle class="apple" cx="34" cy="50" r="4.5"/></g>'),
  flowers: sceneSvg('0 0 90 40',
    '<path d="M4 40C6 26 18 20 26 26C30 14 48 12 52 24C58 16 76 16 82 28C88 30 90 36 88 40Z" fill="#A7E8C6" stroke="' + SCENE_INK + '" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<g stroke="' + SCENE_INK + '" stroke-width="2"><circle cx="18" cy="26" r="5" fill="#F8B9D5"/><circle cx="18" cy="26" r="2" fill="#FFE066"/><circle cx="40" cy="20" r="5" fill="#DCC6F5"/><circle cx="40" cy="20" r="2" fill="#FFE066"/><circle cx="62" cy="22" r="5" fill="#FFB98A"/><circle cx="62" cy="22" r="2" fill="#FFE066"/><circle cx="78" cy="30" r="5" fill="#F8B9D5"/><circle cx="78" cy="30" r="2" fill="#FFE066"/></g>'),
  butterfly: sceneSvg('0 0 30 24',
    '<g stroke="' + SCENE_INK + '" stroke-width="2"><ellipse cx="9" cy="9" rx="7" ry="6" fill="#DCC6F5"/><ellipse cx="21" cy="9" rx="7" ry="6" fill="#DCC6F5"/><ellipse cx="10" cy="18" rx="5" ry="4" fill="#F8B9D5"/><ellipse cx="20" cy="18" rx="5" ry="4" fill="#F8B9D5"/></g>' +
    '<rect x="13.5" y="5" width="3" height="16" rx="1.5" fill="' + SCENE_INK + '"/>'),

  // Playroom extras: a rainbow wall sticker and a round wall clock
  rainbow: sceneSvg('0 0 80 44',
    '<path d="M6 42A34 34 0 0 1 74 42" fill="none" stroke="#F8B9D5" stroke-width="7" stroke-linecap="round"/>' +
    '<path d="M14 42A26 26 0 0 1 66 42" fill="none" stroke="#FFE066" stroke-width="7" stroke-linecap="round"/>' +
    '<path d="M22 42A18 18 0 0 1 58 42" fill="none" stroke="#A7E8C6" stroke-width="7" stroke-linecap="round"/>' +
    '<path d="M30 42A10 10 0 0 1 50 42" fill="none" stroke="#A9D9FA" stroke-width="7" stroke-linecap="round"/>' +
    '<path d="M2 42a6 6 0 0 1 10-4a5 5 0 0 1 8 4ZM60 42a6 6 0 0 1 10-4a5 5 0 0 1 8 4Z" fill="#FFFFFF" stroke="' + SCENE_INK + '" stroke-width="2"/>'),
  clock: sceneSvg('0 0 40 62',
    '<g class="clock-pendulum"><path d="M20 30V52" stroke="' + SCENE_INK + '" stroke-width="2.5"/><circle cx="20" cy="54" r="5" fill="#FFE066" stroke="' + SCENE_INK + '" stroke-width="2.5"/></g>' +
    '<circle cx="20" cy="20" r="17" fill="#FFFFFF" stroke="' + SCENE_INK + '" stroke-width="3"/>' +
    '<circle cx="20" cy="20" r="13" fill="none" stroke="#F8B9D5" stroke-width="2" stroke-dasharray="2 4.8"/>' +
    '<path class="clock-hour" d="M20 20L26 23" stroke="' + SCENE_INK + '" stroke-width="2.6" stroke-linecap="round"/>' +
    '<path class="clock-minute" d="M20 20V9" stroke="' + SCENE_INK + '" stroke-width="2.2" stroke-linecap="round"/>' +
    '<circle cx="20" cy="20" r="2.2" fill="#F49AB8"/>'),
  // Garden extras
  backHills: sceneSvg('0 0 200 40',
    '<path d="M0 40V26C24 10 48 14 70 24C96 8 132 10 150 22C170 12 186 14 200 22V40Z" fill="#E2F5E0" stroke="' + SCENE_INK + '" stroke-width="2" stroke-linejoin="round" opacity="0.9"/>'),
  skyRainbow: sceneSvg('0 0 120 60',
    '<g fill="none" stroke-width="6" opacity="0.55"><path d="M6 60A54 54 0 0 1 114 60" stroke="#F8B9D5"/><path d="M13 60A47 47 0 0 1 107 60" stroke="#FFE066"/><path d="M20 60A40 40 0 0 1 100 60" stroke="#A7E8C6"/><path d="M27 60A33 33 0 0 1 93 60" stroke="#A9D9FA"/></g>'),
  birdhouse: sceneSvg('0 0 40 90',
    '<rect x="17" y="40" width="6" height="50" fill="#C99A6E" stroke="' + SCENE_INK + '" stroke-width="2.5"/>' +
    '<path d="M6 22H34V46H6Z" fill="#A9D9FA" stroke="' + SCENE_INK + '" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M2 24L20 6L38 24Z" fill="#F49AB8" stroke="' + SCENE_INK + '" stroke-width="3" stroke-linejoin="round"/>' +
    '<circle cx="20" cy="32" r="5" fill="' + SCENE_INK + '"/>' +
    '<path d="M16 41H24" stroke="' + SCENE_INK + '" stroke-width="2.5" stroke-linecap="round"/>' +
    '<path d="M28 4c3-3 7-2 8 1c-2 0-3 1-4 3c-1-2-3-3-4-4z" fill="#FFE066" stroke="' + SCENE_INK + '" stroke-width="1.8"/>'),
  // Night extras
  mountains: sceneSvg('0 0 200 50',
    '<path d="M0 50V34L22 18L40 30L66 8L92 32L112 20L140 36L164 14L186 30L200 24V50Z" fill="#6E5C9C" stroke="#2E2340" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="M60 14L66 8L72 14L68 13L66 15L63 13Z M158 20L164 14L170 20L167 19L164 21L161 19Z" fill="#E9E1F3"/>'),
  // Starry night pieces
  moon: sceneSvg('0 0 60 60',
    '<circle cx="34" cy="28" r="27" fill="#FFF3B0" opacity="0.12"/>' +
    '<path d="M38 8A22 22 0 1 0 52 40A18 18 0 1 1 38 8Z" fill="#FFF3B0" stroke="' + SCENE_INK + '" stroke-width="3" stroke-linejoin="round"/>' +
    '<g class="moon-eyes" fill="' + SCENE_INK + '"><circle cx="20" cy="30" r="2.2"/><circle cx="30" cy="34" r="2.2"/></g>' +
    '<path d="M19 40Q24 44 30 41" fill="none" stroke="' + SCENE_INK + '" stroke-width="2" stroke-linecap="round"/>' +
    '<circle cx="17" cy="36" r="2.5" fill="#F9A8C8" opacity="0.7"/>'),
  tent: sceneSvg('0 0 110 80',
    '<path d="M55 6L104 76H6Z" fill="#FFE58F" stroke="' + SCENE_INK + '" stroke-width="3.5" stroke-linejoin="round"/>' +
    '<path d="M55 6L72 76M55 6L38 76" stroke="#F6B567" stroke-width="4"/>' +
    '<path d="M55 20L40 76H70Z" fill="#6B5B8E" stroke="' + SCENE_INK + '" stroke-width="3" stroke-linejoin="round"/>' +
    '<g class="tent-flap"><path d="M55 20C50 40 46 60 40 76L48 76C50 56 52 40 55 20Z" fill="#FFE58F" stroke="' + SCENE_INK + '" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="M55 20C60 40 64 60 70 76" fill="none" stroke="#FFD3E6" stroke-width="3"/></g>' +
    '<path d="M50 2L55 6L60 0" fill="none" stroke="' + SCENE_INK + '" stroke-width="3" stroke-linecap="round"/>' +
    '<path class="tent-flag" d="M62 2V-8L74 -4L62 0" fill="#F49AB8" stroke="' + SCENE_INK + '" stroke-width="2"/>'),
  lantern: sceneSvg('0 0 30 50',
    '<circle cx="15" cy="30" r="14" fill="#FFE066" opacity="0.35"/>' +
    '<path d="M15 2V8" stroke="' + SCENE_INK + '" stroke-width="2.5"/><rect x="8" y="8" width="14" height="5" rx="2" fill="#C99A6E" stroke="' + SCENE_INK + '" stroke-width="2.5"/>' +
    '<rect x="7" y="13" width="16" height="24" rx="5" fill="#FFF3B0" stroke="' + SCENE_INK + '" stroke-width="2.5"/>' +
    '<rect x="8" y="37" width="14" height="5" rx="2" fill="#C99A6E" stroke="' + SCENE_INK + '" stroke-width="2.5"/>'),
  bushes: sceneSvg('0 0 90 34',
    '<path d="M2 34C2 20 14 14 24 20C28 6 50 4 56 18C64 10 82 12 86 26C88 30 88 32 88 34Z" fill="#4E8C6A" stroke="' + SCENE_INK + '" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<g fill="#FFE066"><circle cx="22" cy="24" r="2"/><circle cx="70" cy="22" r="2"/></g>' +
    '<g class="bush-owl"><circle cx="44" cy="17" r="4.2" fill="#FFFFFF" stroke="' + SCENE_INK + '" stroke-width="1.5"/><circle cx="53" cy="17" r="4.2" fill="#FFFFFF" stroke="' + SCENE_INK + '" stroke-width="1.5"/>' +
    '<circle class="bush-owl-pupil" cx="44.5" cy="17.5" r="2" fill="' + SCENE_INK + '"/><circle class="bush-owl-pupil" cx="53.5" cy="17.5" r="2" fill="' + SCENE_INK + '"/><path d="M47 21L48.5 24L50 21Z" fill="#F6B567"/></g>'),
  // A little bird that flaps across the sky now and then
  bird: sceneSvg('0 0 40 24',
    '<ellipse cx="20" cy="15" rx="8" ry="6" fill="#A9D9FA" stroke="' + SCENE_INK + '" stroke-width="2"/>' +
    '<circle cx="26" cy="12" r="4.5" fill="#A9D9FA" stroke="' + SCENE_INK + '" stroke-width="2"/><circle cx="27.5" cy="11" r="1.1" fill="' + SCENE_INK + '"/><path d="M30.5 12L34 13L30.5 14Z" fill="#F6B567" stroke="' + SCENE_INK + '" stroke-width="1"/>' +
    '<path class="bird-wing" d="M20 13C14 2 8 3 6 6C10 8 14 11 20 15Z" fill="#DCEFFF" stroke="' + SCENE_INK + '" stroke-width="2" stroke-linejoin="round"/>'),
  // A friendly bee that buzzes around the flowers
  bee: sceneSvg('0 0 30 24',
    '<ellipse class="bee-wing" cx="12" cy="6" rx="5" ry="4" fill="#FFFFFF" stroke="' + SCENE_INK + '" stroke-width="1.5" opacity="0.9"/>' +
    '<ellipse class="bee-wing" cx="18" cy="6" rx="5" ry="4" fill="#FFFFFF" stroke="' + SCENE_INK + '" stroke-width="1.5" opacity="0.9"/>' +
    '<ellipse cx="15" cy="15" rx="10" ry="7" fill="#FFE066" stroke="' + SCENE_INK + '" stroke-width="2"/>' +
    '<path d="M12 8.5V21.5M17 8.5V21.5" stroke="' + SCENE_INK + '" stroke-width="2.5"/>' +
    '<circle cx="22" cy="13" r="1.2" fill="' + SCENE_INK + '"/>'),
  // Grass tufts that ripple in the breeze
  grass: sceneSvg('0 0 400 12',
    (function () {
      var tufts = '';
      for (var g = 0; g < 26; g++) {
        var x = 6 + g * 15;
        tufts += '<path class="tuft tuft-' + (g % 3) + '" d="M' + x + ' 12Q' + (x - 1) + ' 7 ' + (x - 3) + ' 4M' + x + ' 12Q' + x + ' 6 ' + (x + 1) + ' 3M' + x + ' 12Q' + (x + 1) + ' 8 ' + (x + 4) + ' 5" fill="none" stroke="#5FBF8C" stroke-width="2" stroke-linecap="round"/>';
      }
      return tufts;
    })())
};

// Where each piece goes: left/right/top/bottom/width in % of the stage
var SCENE_LAYOUTS = {
  playroom: [
    { piece: 'rainbow', left: 4, top: 15, width: 14 },
    { piece: 'bookcase', left: 4, bottom: 41, width: 17 },
    { piece: 'window', left: 31, top: 11, width: 38 },
    { piece: 'clock', right: 18.6, top: 10.5, width: 5.8 },
    { piece: 'frame', right: 17, top: 30, width: 9 },
    { piece: 'plant', right: 3, bottom: 40, width: 11 }
  ],
  garden: [
    { piece: 'skyRainbow', left: 26, top: 12, width: 30 },
    { piece: 'sun', right: 6, top: 6, width: 11 },
    { piece: 'cloud', left: 10, top: 10, width: 15, className: 'scene-drift' },
    { piece: 'cloud', left: 58, top: 6, width: 11, className: 'scene-drift scene-drift-slow' },
    { piece: 'cloud', left: 40, top: 20, width: 8, className: 'scene-drift scene-drift-fast' },
    { piece: 'bird', left: -8, top: 16, width: 5, className: 'scene-fly' },
    { piece: 'bird', left: -8, top: 26, width: 4, className: 'scene-fly scene-fly-late' },
    { piece: 'backHills', left: 0, bottom: 45, width: 100 },
    { piece: 'hills', left: 0, bottom: 41, width: 100 },
    { piece: 'fence', left: 0, bottom: 41, width: 100 },
    { piece: 'grass', left: 0, bottom: 40, width: 100 },
    { piece: 'appleTree', left: 3, bottom: 40, width: 17 },
    { piece: 'flowers', left: 21, bottom: 40, width: 16 },
    { piece: 'birdhouse', right: 22, bottom: 40, width: 5 },
    { piece: 'flowers', right: 2, bottom: 40, width: 20 },
    { piece: 'butterfly', left: 30, top: 30, width: 5, className: 'scene-flutter' },
    { piece: 'butterfly', right: 30, top: 22, width: 4, className: 'scene-flutter scene-flutter-late' },
    { piece: 'bee', left: 26, bottom: 52, width: 3.5, className: 'scene-buzz' },
    { piece: 'bee', right: 12, bottom: 50, width: 3, className: 'scene-buzz scene-buzz-late' }
  ],
  night: [
    { piece: 'moon', right: 8, top: 12, width: 11 },
    { piece: 'mountains', left: 0, bottom: 41, width: 100 },
    { piece: 'tent', left: 4, bottom: 40, width: 24 },
    { piece: 'bushes', right: 2, bottom: 40, width: 22 },
    { piece: 'lantern', right: 26, bottom: 40, width: 4.5 }
  ]
};

// Which song plays with each background
var ANIMATION_SCENE_MUSIC = { playroom: 'music-town', garden: 'music-menu', night: 'music-lullaby' };

// Fairy lights: a wire that droops in five loops, with glowing bulbs hanging from it
function drawFairyLights() {
  var wire = 'M0 2';
  var bulbs = '';
  for (var k = 0; k < 5; k++) {
    wire += ' Q' + (k * 20 + 10) + ' 26 ' + (k * 20 + 20) + ' 2';
    [0.2, 0.5, 0.8].forEach(function (t, n) {
      var x = k * 20 + 20 * t;
      var y = (1 - t) * (1 - t) * 2 + 2 * (1 - t) * t * 26 + t * t * 2;
      bulbs += '<i class="bulb-' + ((k * 3 + n) % 4) + '" style="left:' + x + '%;top:' + (y / 30 * 100) + '%"></i>';
    });
  }
  return '<div class="scene-lights">' +
    '<svg viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true"><path d="' + wire + '" fill="none" stroke="#514168" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg>' +
    bulbs + '</div>';
}

// ----- The rugs: drawn so they look like they are lying flat on the floor -----
// The drawing is stretched to fill the rug area, so lines keep their thickness (non-scaling-stroke).
var RUG_LINE = ' vector-effect="non-scaling-stroke"';

// A four-sided shape that is narrower at the back, like a blanket seen from the front
function rugCorner(x, y) {
  // x and y from 0 to 1 -> point on a blanket that is 80% as wide at the back as at the front
  var top = 6, bottom = 94;
  var py = top + (bottom - top) * y;
  var inset = 30 * (1 - y);
  var px = inset + (300 - 2 * inset) * x;
  return px.toFixed(1) + ' ' + py.toFixed(1);
}

function rugQuad(x1, y1, x2, y2) {
  return 'M' + rugCorner(x1, y1) + 'L' + rugCorner(x2, y1) + 'L' + rugCorner(x2, y2) + 'L' + rugCorner(x1, y2) + 'Z';
}

function drawRug(scene) {
  var ink = SCENE_INK;
  var svg = '<svg viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden="true">';
  if (scene === 'garden') {
    // Picnic blanket: soft peach checks on cream, a little shadow and a white fringe
    var rows = [0, 0.16, 0.34, 0.54, 0.76, 1]; // bands get bigger toward the front
    var g = '<path d="' + rugQuad(0.01, 0.06, 1.01, 1.06) + '" fill="#5FBF8C" opacity="0.25"/>';
    g += '<path d="' + rugQuad(0, 0, 1, 1) + '" fill="#FFF9EF"/>';
    for (var c = 1; c < 10; c += 2) g += '<path d="' + rugQuad(c / 10, 0, (c + 1) / 10, 1) + '" fill="#FFB98A" opacity="0.45"/>';
    for (var r = 1; r < rows.length - 1; r += 2) g += '<path d="' + rugQuad(0, rows[r], 1, rows[r + 1]) + '" fill="#FFB98A" opacity="0.45"/>';
    g += '<path d="' + rugQuad(0.035, 0.08, 0.965, 0.92) + '" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="5 4"' + RUG_LINE + '/>';
    g += '<path d="' + rugQuad(0, 0, 1, 1) + '" fill="none" stroke="' + ink + '" stroke-width="3" stroke-linejoin="round"' + RUG_LINE + '/>';
    var fringe = '';
    for (var f = 0; f <= 24; f++) {
      var fx = f / 24;
      var a = rugCorner(fx, 1).split(' '), b = rugCorner(fx, 0).split(' ');
      fringe += 'M' + a[0] + ' ' + a[1] + 'v5M' + b[0] + ' ' + b[1] + 'v-4';
    }
    g += '<path d="' + fringe + '" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"' + RUG_LINE + '/>';
    svg += g;
  } else if (scene === 'night') {
    // Cozy quilt: lilac with a darker stitched border, little stars and yellow tassels
    var q = '<path d="' + rugQuad(0.01, 0.06, 1.01, 1.06) + '" fill="#1E3A2C" opacity="0.25"/>';
    q += '<path d="' + rugQuad(0, 0, 1, 1) + '" fill="#9F86D9"/>';
    q += '<path d="' + rugQuad(0.06, 0.14, 0.94, 0.86) + '" fill="#DCC6F5"/>';
    q += '<path d="' + rugQuad(0.04, 0.09, 0.96, 0.91) + '" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="5 4"' + RUG_LINE + '/>';
    for (var qc = 1; qc < 6; qc++) q += '<path d="M' + rugCorner(0.06 + 0.88 * qc / 6, 0.14) + 'L' + rugCorner(0.06 + 0.88 * qc / 6, 0.86) + '" stroke="#C9B6F5" stroke-width="2"' + RUG_LINE + '/>';
    q += '<path d="M' + rugCorner(0.06, 0.5) + 'L' + rugCorner(0.94, 0.5) + '" stroke="#C9B6F5" stroke-width="2"' + RUG_LINE + '/>';
    [[0.15, 0.3], [0.35, 0.68], [0.52, 0.32], [0.7, 0.7], [0.86, 0.34], [0.25, 0.75], [0.62, 0.5]].forEach(function (st) {
      var pt = rugCorner(st[0], st[1]).split(' ');
      q += '<circle cx="' + pt[0] + '" cy="' + pt[1] + '" r="3.2" fill="#FFE066" stroke="' + ink + '" stroke-width="1.2"' + RUG_LINE + '/>';
    });
    q += '<path d="' + rugQuad(0, 0, 1, 1) + '" fill="none" stroke="' + ink + '" stroke-width="3" stroke-linejoin="round"' + RUG_LINE + '/>';
    [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(function (cn) {
      var pt = rugCorner(cn[0], cn[1]).split(' ');
      q += '<circle cx="' + pt[0] + '" cy="' + pt[1] + '" r="5" fill="#FFE066" stroke="' + ink + '" stroke-width="1.5"' + RUG_LINE + '/>';
    });
    svg += q;
  } else {
    // Playroom: a round braided rug with a scalloped lilac edge, soft rings, stitches and a flower
    var o = '<ellipse cx="150" cy="54" rx="148" ry="44" fill="#514168" opacity="0.08"/>';
    var bumps = '';
    for (var k = 0; k < 28; k++) {
      var ang = k / 28 * Math.PI * 2;
      bumps += '<circle cx="' + (150 + 141 * Math.cos(ang)).toFixed(1) + '" cy="' + (50 + 41 * Math.sin(ang)).toFixed(1) + '" r="8" fill="#DCC6F5" stroke="' + ink + '" stroke-width="2"' + RUG_LINE + '/>';
    }
    o += bumps;
    o += '<ellipse cx="150" cy="50" rx="141" ry="41" fill="#DCC6F5"/>';
    o += '<ellipse cx="150" cy="50" rx="132" ry="37" fill="#F8D6E6" stroke="' + ink + '" stroke-width="2"' + RUG_LINE + '/>';
    o += '<ellipse cx="150" cy="50" rx="122" ry="33" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="4 4"' + RUG_LINE + '/>';
    o += '<ellipse cx="150" cy="50" rx="102" ry="27" fill="#FFF9EF"/>';
    o += '<ellipse cx="150" cy="50" rx="84" ry="22" fill="#FFE0EE"/>';
    o += '<ellipse cx="150" cy="50" rx="66" ry="17" fill="#FFF9EF"/>';
    o += '<ellipse cx="150" cy="50" rx="74" ry="19.5" fill="none" stroke="#F49AB8" stroke-width="2" stroke-dasharray="3 5"' + RUG_LINE + '/>';
    for (var pe = 0; pe < 6; pe++) {
      var pa = pe / 6 * Math.PI * 2;
      o += '<ellipse cx="' + (150 + 14 * Math.cos(pa)).toFixed(1) + '" cy="' + (50 + 5 * Math.sin(pa)).toFixed(1) + '" rx="9" ry="4" fill="#A7E8C6" stroke="' + ink + '" stroke-width="1.5" transform="rotate(' + (pa * 180 / Math.PI).toFixed(0) + ' ' + (150 + 14 * Math.cos(pa)).toFixed(1) + ' ' + (50 + 5 * Math.sin(pa)).toFixed(1) + ')"' + RUG_LINE + '/>';
    }
    o += '<ellipse cx="150" cy="50" rx="7" ry="3.5" fill="#FFE066" stroke="' + ink + '" stroke-width="1.5"' + RUG_LINE + '/>';
    svg += o;
  }
  return svg + '</svg>';
}

// Draws the background into a stage (also used for the little previews)
function drawAnimationScene(stageEl, scene) {
  var name = ANIMATION_SCENES.indexOf(scene) !== -1 ? scene : 'playroom';
  ANIMATION_SCENES.forEach(function (s) { stageEl.classList.remove('scene-' + s); });
  stageEl.classList.add('scene-' + name);
  var html = '<div class="anim-floor"></div>';
  if (name === 'night') {
    html += '<div class="scene-stars">' + new Array(16).join('<i></i>') + '</div>' +
      '<div class="scene-shooting-star"></div><div class="scene-shooting-star star-2"></div><div class="scene-shooting-star star-3"></div>' +
      '<div class="scene-fireflies">' + new Array(7).join('<i></i>') + '</div>';
  }
  if (name !== 'garden') html += drawFairyLights();
  SCENE_LAYOUTS[name].forEach(function (item) {
    var style = 'width:' + item.width + '%;';
    ['left', 'right', 'top', 'bottom'].forEach(function (side) {
      if (item[side] !== undefined) style += side + ':' + item[side] + '%;';
    });
    var inner = item.piece === 'fence' ? '' : SCENE_PIECES[item.piece];
    html += '<div class="scene-piece scene-' + item.piece + (item.className ? ' ' + item.className : '') + '" style="' + style + '">' + inner + '</div>';
  });
  html += '<div class="anim-rug">' + drawRug(name) + '</div>';
  stageEl.innerHTML = html;
}


// Builds the cartoon inside `stageEl`.
// animation: { items, setup: [scene, ...], turn: [scene, ...] }
// settings.players: the avatar animal of each player, like ['fox'] or ['fox', 'bunny', 'cat'] (up to 8)
// settings.scene: 'playroom', 'garden' or 'night'
function createGameAnimation(stageEl, animation, settings) {
  var config = settings || {};
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var playerAvatars = (config.players && config.players.length ? config.players : ['owl']).slice(0, MAX_SHOW_PLAYERS).map(function (name) {
    return ANIMATION_AVATARS.indexOf(name) !== -1 ? name : 'owl';
  });
  var actors = playerAvatars.map(function (avatar, index) {
    return { id: 'p' + (index + 1), look: 'player', avatar: avatar, hidden: false };
  }).concat(animation.items);
  var model = {};
  var parts = {};
  var currentPlayer = 0;
  var abortId = 0;

  // The background the children picked (playroom, garden or starry night)
  drawAnimationScene(stageEl, config.scene);

  // "player" in a scene means whoever's turn it is
  function who(id) {
    return id === 'player' ? 'p' + (currentPlayer + 1) : id;
  }

  // Where each actor starts: players on the left, items spread out on the rug
  function startingSpot(actor, itemIndex, itemCount) {
    if (actor.look === 'player') {
      var number = Number(actor.id.slice(1)) - 1;
      var count = playerAvatars.length;
      if (count <= 2) {
        return number === 0 ? { x: 11, y: 94, w: 18, h: 28 } : { x: 25, y: 95, w: 17, h: 27 };
      }
      // 3 or more players: two rows on the left side, the back row a bit smaller
      var perRow = Math.ceil(count / 2);
      var row = number < perRow ? 0 : 1;
      var col = row === 0 ? number : number - perRow;
      var gap = 30 / perRow;
      var w = Math.min(15, gap * 1.4);
      return row === 0
        ? { x: 3 + gap * (col + 0.5), y: 95, w: w, h: w * 1.6 }
        : { x: 3 + gap * (col + 1), y: 80, w: w * 0.85, h: w * 1.35 };
    }
    var rugLeft = 34, rugW = 58;
    if (itemCount > 4) { // lots of things: a zigzag, so they stay big enough and all fit on the rug
      var step = 50 / itemCount;
      var bigW = itemCount > 6 ? 8.8 : 10.4;
      return { x: 38 + step * (itemIndex + 0.5), y: itemIndex % 2 ? 95.5 : 86, w: bigW, h: bigW * 1.48 };
    }
    var slotW = rugW / Math.max(1, itemCount);
    var baseW = Math.min(12.5, Math.max(8.5, slotW * 0.62));
    var cupW = Math.min(13.5, baseW * 1.08);
    var x = rugLeft + slotW * (itemIndex + 0.5);
    return actor.look === 'cup'
      ? { x: x, y: 89, w: cupW, h: cupW * 1.48 }
      : { x: x, y: 90, w: baseW, h: baseW * 1.48 };
  }

  function build() {
    var oldSprites = stageEl.querySelectorAll('.anim-actor, .anim-pop');
    for (var i = 0; i < oldSprites.length; i++) oldSprites[i].remove();
    model = {};
    parts = {};
    var itemCount = animation.items.length;
    var itemIndex = 0;
    actors.forEach(function (a) {
      var spot = startingSpot(a, a.look === 'player' ? 0 : itemIndex++, itemCount);
      model[a.id] = { x: spot.x, y: spot.y, h: spot.h, r: 0, s: 1, hidden: a.hidden, z: null, under: '' };
      var outer = document.createElement('div');
      outer.className = 'anim-actor' + (a.look === 'player' ? ' anim-player' : '');
      outer.style.width = spot.w + '%';
      outer.style.setProperty('--w', spot.w);
      var inner = document.createElement('div');
      inner.className = 'anim-sprite';
      if (a.look === 'player') {
        var img = document.createElement('img');
        img.src = './images/avatar-' + a.avatar + '.svg';
        img.alt = '';
        inner.appendChild(img);
      } else if (a.look === 'cup') {
        inner.innerHTML = drawAnimationCup(a.color);
      } else if (a.look === 'drawing' && ANIMATION_DRAWINGS[a.drawing] !== undefined) {
        inner.innerHTML = drawObjectSvg(a.drawing);
      } else if (a.look === 'shapes' && a.shapes) {
        inner.innerHTML = drawShapesSvg(a.shapes);
      } else {
        inner.innerHTML = drawStickerSvg(a.emoji);
      }
      outer.appendChild(inner);
      stageEl.appendChild(outer);
      parts[a.id] = { outer: outer, inner: inner };
      draw(a.id);
    });
    markActive();
  }

  // The player whose turn it is stands out; the other one waits
  function markActive() {
    playerAvatars.forEach(function (avatar, index) {
      var p = parts['p' + (index + 1)];
      if (!p) return;
      // currentPlayer -1 means everyone at once (the warm-up)
      p.outer.classList.toggle('is-active', index === currentPlayer && playerAvatars.length > 1);
      p.outer.classList.toggle('is-waiting', currentPlayer !== -1 && index !== currentPlayer);
    });
  }

  function draw(id) {
    var m = model[id];
    var p = parts[id];
    p.outer.style.left = m.x + '%';
    p.outer.style.top = m.y + '%';
    p.outer.style.opacity = m.hidden ? 0 : 1;
    p.outer.style.zIndex = m.z !== null ? m.z : Math.round(m.y);
    p.inner.style.transform = 'rotate(' + m.r + 'deg) scale(' + m.s + ')';
  }

  // Moves one actor through a list of in-between poses
  function animateTo(id, frames, duration, instant) {
    var m = model[id];
    var p = parts[id];
    var from = Object.assign({}, m);
    var poses = [from].concat(frames.map(function (f) { return Object.assign({}, from, f); }));
    var last = Object.assign({}, frames[frames.length - 1]);
    delete last.jump;
    Object.assign(m, last);
    if (instant || reduceMotion) {
      draw(id);
      return Promise.resolve();
    }
    p.outer.style.zIndex = 300;
    var a1 = p.outer.animate(poses.map(function (f) {
      return { left: f.x + '%', top: f.y + '%', opacity: f.hidden ? 0 : 1 };
    }), { duration: duration, easing: 'ease-in-out' });
    var a2 = p.inner.animate(poses.map(function (f) {
      return { transform: 'translateY(' + (f.jump || 0) + '%) rotate(' + f.r + 'deg) scale(' + f.s + ')' };
    }), { duration: duration, easing: 'ease-in-out' });
    return Promise.all([a1.finished, a2.finished]).catch(function () {}).then(function () { draw(id); });
  }

  function popLabel(text, id) {
    var m = model[id];
    if (!m) return Promise.resolve();
    var label = document.createElement('div');
    label.className = 'anim-pop';
    label.textContent = text;
    label.style.left = Math.min(Math.max(m.x, 12), 88) + '%';
    label.style.top = Math.max(m.y - m.h - 5, 12) + '%';
    stageEl.appendChild(label);
    var anim = label.animate([
      { opacity: 0, transform: 'translate(-50%, -80%)' },
      { opacity: 1, transform: 'translate(-50%, -100%)', offset: 0.2 },
      { opacity: 1, transform: 'translate(-50%, -100%)', offset: 0.8 },
      { opacity: 0, transform: 'translate(-50%, -130%)' }
    ], { duration: 1600 });
    return anim.finished.catch(function () {}).then(function () { label.remove(); });
  }

  // One action from the fixed list
  async function runAction(action, instant) {
    if (!action) return;
    if (!instant && typeof playHootSound === 'function') playHootSound(action.do);
    var id = who(action.actor);
    var m = id ? model[id] : null;
    var targetId = who(action.target);
    var t = targetId ? model[targetId] : null;
    if (action.do !== 'score' && !m) return;
    switch (action.do) {
      case 'appear':
        return animateTo(id, [{ hidden: false, s: 0.3 }, { hidden: false, s: 1.15 }, { hidden: false, s: 1 }], 500, instant);
      case 'hide':
        return animateTo(id, [{ hidden: true, s: 0.4 }], 400, instant);
      case 'moveTo': {
        var other = model[who(action.to)];
        if (!other) return;
        return animateTo(id, [{ x: Math.max(5, Math.min(95, other.x + (m.x < other.x ? -9 : 9))) }], 700, instant);
      }
      case 'cover': {
        if (!t) return;
        var groundY = m.y;
        t.under = '';
        await animateTo(id, [{ y: groundY - 16, hidden: false }], 450, instant);
        t.z = 1;
        await animateTo(targetId, [{ x: m.x, y: groundY - 1, hidden: false }], 450, instant);
        await animateTo(id, [{ y: groundY }], 400, instant);
        t.hidden = true;
        t.under = id;
        t.z = null;
        draw(targetId);
        return;
      }
      case 'reveal': {
        if (!t) return;
        t.x = m.x;
        t.y = Math.min(m.y + 6, 97);
        t.hidden = false;
        t.under = '';
        t.z = 1;
        draw(targetId);
        return animateTo(id, [{ y: m.y - 11, r: -14 }], 600, instant);
      }
      case 'shuffle': {
        var withId = who(action.with);
        var o = model[withId];
        if (!o) return;
        var ax = m.x;
        var bx = o.x;
        var mid = (ax + bx) / 2;
        await Promise.all([
          animateTo(id, [{ x: mid, y: m.y - 7 }, { x: bx, y: m.y }], 800, instant),
          animateTo(withId, [{ x: mid, y: o.y + 2 }, { x: ax, y: o.y }], 800, instant)
        ]);
        Object.keys(model).forEach(function (key) {
          if (model[key].under === id) { model[key].x = bx; draw(key); }
          else if (model[key].under === withId) { model[key].x = ax; draw(key); }
        });
        return;
      }
      case 'toss':
        if (!t) return;
        if (m.hidden) { m.hidden = false; draw(id); }
        await animateTo(id, [{ x: (m.x + t.x) / 2, y: t.y - t.h - 22, r: 180 }, { x: t.x, y: t.y - t.h * 0.6, r: 360 }], 800, instant);
        m.r = 0;
        return animateTo(id, [{ x: Math.min(t.x + 6, 95), y: 96 }], 350, instant);
      case 'stack':
        if (!t) return;
        m.z = Math.round(t.y) + 1;
        return animateTo(id, [{ x: t.x, y: t.y - 30, hidden: false, r: 0 }, { x: t.x, y: t.y - t.h * 0.95 }], 700, instant);
      case 'wobble':
        return animateTo(id, [{ r: -9 }, { r: 8 }, { r: -5 }, { r: 3 }, { r: 0 }], 900, instant);
      case 'fall':
        m.z = null;
        return animateTo(id, [{ x: m.x + 4, y: m.y - 4, r: 30 }, { x: Math.min(m.x + 9, 95), y: 96, r: 100 }], 700, instant);
      case 'point': {
        var lean = t && t.x < m.x ? -9 : 9;
        var leaning = animateTo(id, [{ r: lean }, { r: lean }, { r: 0 }], 1000, instant);
        if (t) {
          animateTo(targetId, [{ s: 1.12 }, { s: 1 }], 600, instant);
          if (!instant && !reduceMotion) popLabel('?', targetId);
        }
        return leaning;
      }
      case 'cheer':
        return animateTo(id, [{ jump: -14 }, { jump: 0 }, { jump: -10 }, { jump: 0 }], 800, instant);
      case 'score':
        if (instant) return;
        popLabel(action.text, who(action.at));
        return new Promise(function (resolve) { setTimeout(resolve, 700); });
      default:
        return;
    }
  }

  function cancelMotion() {
    var running = stageEl.getAnimations ? stageEl.getAnimations({ subtree: true }) : [];
    running.forEach(function (a) {
      // Keep the background's own CSS animations (lights, moon, stars) running
      if (typeof CSSAnimation !== 'undefined' && a instanceof CSSAnimation) return;
      if (typeof CSSTransition !== 'undefined' && a instanceof CSSTransition) return;
      a.cancel();
    });
  }

  async function runScene(scene, instant) {
    for (var k = 0; k < (scene || []).length; k++) await runAction(scene[k], instant);
  }

  return {
    // Fresh stage, before any step
    reset: function () {
      abortId = abortId + 1;
      cancelMotion();
      currentPlayer = 0;
      build();
    },

    // Shows the stage right before a step: group is 'setup' or 'turn'
    showBefore: async function (group, index, playerIndex) {
      abortId = abortId + 1;
      cancelMotion();
      currentPlayer = 0;
      build();
      var setupCount = group === 'setup' ? index : animation.setup.length;
      for (var i = 0; i < setupCount; i++) await runScene(animation.setup[i], true);
      currentPlayer = playerIndex || 0;
      markActive();
      if (group === 'turn') {
        for (var j = 0; j < index; j++) await runScene(animation.turn[j], true);
      }
    },

    // Plays one step's actions. If stopped half way, the rest jumps to its end.
    play: async function (group, index, playerIndex) {
      currentPlayer = group === 'turn' ? (playerIndex || 0) : 0;
      markActive();
      var myAbort = abortId;
      var scene = (group === 'setup' ? animation.setup : animation.turn)[index] || [];
      for (var k = 0; k < scene.length; k++) {
        await runAction(scene[k], myAbort !== abortId);
      }
    },

    // The player jumps for joy with a label (a point, or winning)
    celebrate: function (playerIndex, text) {
      var id = 'p' + ((playerIndex || 0) + 1);
      if (!model[id]) return Promise.resolve();
      if (text && !reduceMotion) popLabel(text, id);
      return animateTo(id, [{ jump: -16 }, { jump: 0 }, { jump: -12 }, { jump: 0 }, { jump: -8 }, { jump: 0 }], 1200, false);
    },

    // Warm-up: every player wiggles and hops
    wiggle: function () {
      currentPlayer = -1;
      markActive();
      if (typeof playHootSound === 'function') playHootSound('wobble');
      var ids = Object.keys(model).filter(function (id) { return /^p\d+$/.test(id); });
      return Promise.all(ids.map(function (id) {
        return animateTo(id, [{ r: -10, jump: 0 }, { r: 10, jump: -14 }, { r: -10, jump: 0 }, { r: 10, jump: -14 }, { r: 0, jump: 0 }], 1600, false);
      }));
    },

    setActivePlayer: function (playerIndex) {
      currentPlayer = playerIndex || 0;
      markActive();
    },

    stop: function () {
      abortId = abortId + 1;
      cancelMotion();
    }
  };
}


// =====================================================================
// Show sounds: real recorded sound effects and background music.
// The files in ./sounds are free CC0 sounds (see sounds/CREDITS.md). They are played with the
// Web Audio API so they start instantly and the music can get quieter while Hoot talks.
// =====================================================================

var hootSoundOn = true;   // sound effects
var hootMusicOn = true;   // background music
var hootVoiceOn = true;   // Hoot's voice (when off, the words still show in the speech bubble)

// How loud each one is, from 0 (silent) to 1 (full). Kept in this browser only, like a setting.
var hootVolume = { music: 1, sounds: 1, voice: 1 };
try {
  var savedVolume = JSON.parse(localStorage.getItem('kidventure-volume') || '{}');
  ['music', 'sounds', 'voice'].forEach(function (kind) {
    var level = Number(savedVolume[kind]);
    if (savedVolume[kind] !== undefined && level >= 0 && level <= 1) hootVolume[kind] = level;
  });
} catch (err) { /* no saved volume */ }
var HOOT_SOUND_FOLDER = './sounds/';
var HOOT_MUSIC_TRACK = 'music-menu';
var HOOT_MUSIC_VOLUME = 0.25; // always softer than the sounds
var HOOT_MUSIC_DUCKED = 0.1;

// Which file each sound uses, and how loud. A list means "take turns between these".
var HOOT_SOUNDS = {
  appear: { file: 'appear', volume: 0.7 },
  hide: { file: 'hide', volume: 0.6 },
  moveTo: { file: 'move', volume: 0.6 },
  cover: { file: 'cover', volume: 0.8 },
  reveal: { file: 'reveal', volume: 0.7, then: 'sparkle' },
  shuffle: { file: 'shuffle', volume: 0.8 },
  toss: { file: 'toss', volume: 0.8 },
  stack: { file: 'stack', volume: 0.7 },
  wobble: { file: 'wobble', volume: 0.5 },
  fall: { file: 'fall', volume: 0.8 },
  point: { file: 'point', volume: 0.6 },
  cheer: { file: 'cheer', volume: 0.7 },
  score: { file: 'score', volume: 0.7 },
  sparkle: { file: 'sparkle', volume: 0.8 },
  tap: { file: 'tap', volume: 1.4 },
  hop: { file: 'hop', volume: 0.6 },
  turn: { file: 'turn', volume: 0.8 },
  goPlay: { file: 'go-play', volume: 0.8 },
  warmUp: { file: 'warm-up', volume: 0.8 },
  practice: { file: 'practice', volume: 0.8 },
  tick: { file: 'tick', volume: 1.2 },
  timeUp: { file: 'time-up', volume: 0.9 },
  gotPoint: { file: ['point-jingle-1', 'point-jingle-2', 'point-jingle-3'], volume: 0.9 },
  miss: { file: ['miss-1', 'miss-2'], volume: 0.7 },
  slide: { file: 'slide', volume: 0.7 },
  // loading-screen adventure: footsteps, leaves, the swing and landing
  run: { file: ['run-1', 'run-2', 'run-3', 'run-4'], volume: 0.45 },
  rustle: { file: ['rustle-1', 'rustle-2', 'rustle-3', 'rustle-4'], volume: 0.5 },
  creak: { file: ['creak-1', 'creak-2', 'creak-3'], volume: 0.35 },
  whoosh: { file: 'slide', volume: 0.24 },
  land: { file: 'land', volume: 0.55 },
  crunch: { file: ['crunch-1', 'crunch-2', 'crunch-3', 'crunch-4'], volume: 0.45 },
  ladder: { file: ['ladder-1', 'ladder-2'], volume: 0.45 },
  splash: { file: 'splash', volume: 0.7 },
  paddle: { file: 'paddle', volume: 0.45 },
  meow: { file: ['meow-1', 'meow-2'], volume: 0.6 },
  crackle: { file: 'crackle', volume: 0.7 },
  ouch: { file: 'ouch', volume: 0.6 },
  hiss: { file: 'hiss', volume: 1.4 },
  knock: { file: 'knock', volume: 0.7 },  // Kidventure Town: knock on the bakery door
  honk: { file: 'honk', volume: 0.3 },    // a friendly car beep
  ding: { file: 'ding', volume: 0.4 },    // a shop bell
  beep: { file: 'beep', volume: 0.25 },   // the supermarket till
  bell: { file: 'bell', volume: 0.35 },   // the bicycle bell
  squeak: { file: 'squeak', volume: 0.4 }, // the little rat behind the door in the town house
  winner: { file: 'winner-1', volume: 0.9, then: 'winner2' },
  winner2: { file: 'winner-2', volume: 0.9, then: 'sparkle' }
};

var hootAudio = null;          // { ctx, sfx, music } once the show starts (browsers need a tap first)
var hootSoundBuffers = {};     // file name -> Promise of decoded audio
var hootSoundTurn = {};        // which version of a sound is next
var hootMusicSource = null;

function getHootAudio() {
  if (hootAudio) {
    if (hootAudio.ctx.state === 'suspended') hootAudio.ctx.resume();
    return hootAudio;
  }
  try {
    var ctx = new (window.AudioContext || window.webkitAudioContext)();
    var sfx = ctx.createGain();
    var music = ctx.createGain();
    music.gain.value = 0;
    sfx.gain.value = hootVolume.sounds;
    sfx.connect(ctx.destination);
    music.connect(ctx.destination);
    hootAudio = { ctx: ctx, sfx: sfx, music: music };
  } catch (err) {
    hootAudio = null;
  }
  return hootAudio;
}

function loadHootSoundFile(name) {
  if (!hootSoundBuffers[name]) {
    var a = getHootAudio();
    hootSoundBuffers[name] = !a ? Promise.resolve(null) : fetch(HOOT_SOUND_FOLDER + name + '.mp3')
      .then(function (res) { return res.ok ? res.arrayBuffer() : null; })
      .then(function (data) {
        if (!data) return null;
        return new Promise(function (resolve) { a.ctx.decodeAudioData(data, resolve, function () { resolve(null); }); });
      })
      .catch(function () { return null; });
  }
  return hootSoundBuffers[name];
}

// Downloads every sound once, when the show starts
function preloadHootSounds() {
  Object.keys(HOOT_SOUNDS).forEach(function (key) {
    [].concat(HOOT_SOUNDS[key].file).forEach(loadHootSoundFile);
  });
}

function playHootSound(name) {
  var sound = HOOT_SOUNDS[name];
  if (!hootSoundOn || !sound || !getHootAudio()) return;
  var file = sound.file;
  if (Array.isArray(file)) {
    var turn = hootSoundTurn[name] || 0;
    hootSoundTurn[name] = turn + 1;
    file = file[turn % file.length];
  }
  loadHootSoundFile(file).then(function (buffer) {
    if (!buffer || !hootSoundOn) return;
    var src = hootAudio.ctx.createBufferSource();
    var gain = hootAudio.ctx.createGain();
    src.buffer = buffer;
    gain.gain.value = sound.volume;
    src.connect(gain).connect(hootAudio.sfx);
    src.start();
    if (sound.then) {
      // the next sound starts just before this one ends
      setTimeout(function () { playHootSound(sound.then); }, Math.max(0, buffer.duration * 1000 - 150));
    }
  });
}

// ----- Background music: streamed via HTMLAudioElement so it starts instantly on click (no decodeAudioData lag) -----

var hootMusicElements = {}; // track name -> preloaded HTMLAudioElement

function getHootMusicElement(name) {
  if (!name) return null;
  if (!hootMusicElements[name]) {
    var audio = new Audio(HOOT_SOUND_FOLDER + name + '.mp3');
    audio.preload = 'auto';
    audio.loop = true;
    hootMusicElements[name] = audio;
  }
  return hootMusicElements[name];
}

function preloadHootMusic(name) {
  var el = getHootMusicElement(name);
  if (el && el.readyState === 0) {
    try { el.load(); } catch (err) { /* ignore */ }
  }
}

function clampMusicVolume(level) {
  return Math.min(1, Math.max(0, Number(level) || 0));
}

function startHootMusic() {
  if (!hootMusicOn) return;
  var el = getHootMusicElement(HOOT_MUSIC_TRACK);
  if (!el) return;
  if (hootMusicSource === el && !el.paused) return;
  if (hootMusicSource && hootMusicSource !== el) stopHootMusic();
  el.loop = true;
  el.volume = clampMusicVolume(hootMusicLevel());
  hootMusicSource = el;
  var playPromise = el.play();
  if (playPromise && typeof playPromise.catch === 'function') {
    playPromise.catch(function () {
      // Browser blocked playback before a user gesture; clear so the next click starts immediately
      if (hootMusicSource === el) hootMusicSource = null;
    });
  }
}

function stopHootMusic() {
  var src = hootMusicSource;
  hootMusicSource = null;
  if (src && typeof src.pause === 'function') {
    try {
      src.pause();
      src.currentTime = 0;
    } catch (err) { /* already stopped */ }
  }
}

// Changes the background song (used by scene thumbnails and loading worlds)
function setHootMusicTrack(name) {
  if (HOOT_MUSIC_TRACK === name && hootMusicSource) return;
  var wasPlaying = !!hootMusicSource;
  stopHootMusic();
  HOOT_MUSIC_TRACK = name;
  if (wasPlaying) startHootMusic();
}

var hootIsTalking = false;
function hootMusicDuck(isTalking) {
  hootIsTalking = isTalking;
  if (!hootMusicSource || typeof hootMusicSource.volume !== 'number') return;
  hootMusicSource.volume = clampMusicVolume(hootMusicLevel());
}

// How loud the music should be right now (quieter while Hoot talks)
function hootMusicLevel() {
  return (hootIsTalking ? HOOT_MUSIC_DUCKED : HOOT_MUSIC_VOLUME) * hootVolume.music;
}

// How loud Hoot's voice should be right now
function hootVoiceLevel() {
  return hootVoiceOn ? hootVolume.voice : 0;
}

// Changes one volume slider: kind is 'music', 'sounds' or 'voice', level is 0 to 1
function setHootVolume(kind, level) {
  if (!hootVolume.hasOwnProperty(kind)) return;
  hootVolume[kind] = Math.min(1, Math.max(0, Number(level) || 0));
  try { localStorage.setItem('kidventure-volume', JSON.stringify(hootVolume)); } catch (err) { /* private mode */ }
  if (kind === 'music' && hootMusicSource && typeof hootMusicSource.volume === 'number') {
    hootMusicSource.volume = clampMusicVolume(hootMusicLevel());
  }
  if (kind === 'sounds' && hootAudio) {
    hootAudio.sfx.gain.setTargetAtTime(hootVolume.sounds, hootAudio.ctx.currentTime, 0.05);
  }
  if (kind === 'voice' && hootVoiceAudio) {
    hootVoiceAudio.volume = hootVoiceLevel();
  }
}

// =====================================================================
// The soft pastel sky behind Kidventure Town, Hoot's Big Lab, the Dream Lift and every loading screen.
// It is drawn again when the page changes or the screen turns.
// =====================================================================
(function () {
  const K='#514168',at=(x,y,k,h)=>`<g transform="translate(${x} ${y}) scale(${k})">${h}</g>`;
  const bloom=(x,y,f,k=1)=>at(x,y,k,`<path d="M0 3 C1 9 0 13 0 17 M0 13 C5 12 7 9 8 6 M0 15 C-5 14 -7 11 -8 8" fill="none" stroke="#3F9A5B" stroke-width="2.4" stroke-linecap="round"/>${[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-5" rx="3.8" ry="5" transform="rotate(${a})" fill="${f}" stroke="${K}" stroke-width="1.3"/>`).join('')}<circle r="3" fill="#FFD766" stroke="${K}" stroke-width="1.2"/>`);
  const tulip=(x,y,f,k=1)=>at(x,y,k,`<path d="M0 0 V18 M0 15 C-7 13 -8 7 -8 4 M0 16 C7 14 8 8 8 5" fill="none" stroke="#3F9A5B" stroke-width="2.6" stroke-linecap="round"/><path d="M-7 -9 L-3 -5 L0 -11 L3 -5 L7 -9 C9 1 5 5 0 5 C-5 5 -9 1 -7 -9Z" fill="${f}" stroke="${K}" stroke-width="1.6" stroke-linejoin="round"/>`);
  const patch=(x,y,k=1)=>at(x,y,k,bloom(-26,2,'#C9A6F7')+tulip(-10,-3,'#FF9E8A')+bloom(6,3,'#fff')+tulip(22,-1,'#FFC857')+bloom(37,4,'#9CC8F7'));
  const soft=(x,y,k,o=1)=>`<g class="map-drift" opacity="${o}">${at(x,y,k,'<path d="M0 34 C-16 34 -20 12 0 10 C4 -10 34 -14 44 0 C58 -12 86 -4 84 12 C102 12 102 34 86 34 Z" fill="#fff"/>')}</g>`;
  const hill=(W,y,h,f,a,line)=>{let d=`M-10 ${y}`;const n=Math.max(2,Math.round(W/330)),w=(W+20)/n;for(let i=0;i<n;i++){const t=h*(.65+.35*Math.sin(i*2.1+a));d+=` q${w/2} ${-t} ${w} 0`}return `<path d="${d} V3000 H-10Z" fill="${f}" ${line||''}/>`};
  const star=(x,y,k,f)=>`<path transform="translate(${x} ${y}) scale(${k})" d="M0 -10 L3 -3 L10 0 L3 3 L0 10 L-3 3 L-10 0 L-3 -3Z" fill="${f}"/>`;
  const grad=(id,...c)=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${c.map((x,i)=>`<stop offset="${i/(c.length-1)}" stop-color="${x}"/>`).join('')}</linearGradient>`;
  const sky=(W,H,c,ph,lilac)=>{const l=c.x/2,r=W-c.x/2;let s=`<defs>${lilac?grad('pl-p','#E3DBFB','#F1E4FB','#FDEBF1'):grad('pl-p','#D2ECFD','#EBE3FB','#FDEBF1')}</defs><rect width="100%" height="100%" fill="url(#pl-p)"/>`;
    s+=soft(l-60,c.y+30,1.2)+soft(r-40,c.y+c.h*.16,1.35)+soft(l-90,c.y+c.h*.55,.9,.8)+soft(r-10,c.y+c.h*.62,1,.8);
    (ph?[[.05,.82],[.94,.79],[.8,.86]]:[[.05,.2],[.12,.42],[.9,.1],[.95,.46],[.87,.5],[.08,.7],[.94,.76],[.5,.02]]).forEach((p,i)=>{s+=star(W*p[0],H*p[1]+20,i%2?1:1.4,['#FFE08A','#fff','#F8C6D6'][i%3])});
    const g=H-(ph?44:70);s+=hill(W,g-10,ph?46:80,lilac?'#DCD0F7':'#D5EFD9',1)+hill(W,g+22,ph?30:46,lilac?'#CDBFF2':'#BCE5C6',3);
    if(!ph)s+=patch(l-10,H-34,.95)+patch(r+4,H-34,.95)+patch(W/2,H-30,.8);else s+=patch(W/2,H-24,.6);return s};
  function draw() {
    let host = document.querySelector('.kw'), box = null, lilac = false;
    if (host) { // Kidventure World: every place except the map, which has its own picture
      const place = host.classList.contains('is-home') ? null : host.querySelector('.kw-room');
      box = place && place.firstElementChild; lilac = !!place && place.classList.contains('kw-lab');
    } else { // a loading screen
      box = document.querySelector('.adventure-page .discovery-card'); host = box && box.closest('.adventure-page'); lilac = !!box && !!box.querySelector('.hq-panel');
    }
    document.querySelectorAll('.has-sky').forEach(function (e) { if (e !== host || !box) { e.classList.remove('has-sky'); const old = e.querySelector(':scope>.place-back'); if (old) old.remove(); } });
    if (!host || !box) return;
    host.classList.add('has-sky');
    if (!document.querySelector('link[href*="Cherry+Bomb"]')) document.head.insertAdjacentHTML('beforeend', '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cherry+Bomb+One&display=swap">'); // the letters of the wooden sign
    const old = host.querySelector(':scope>.place-back'), W = host.offsetWidth, H = host.offsetHeight, key = [lilac, W, H].join();
    if (!W || (old && old.dataset.key === key)) return;
    if (old) old.remove();
    const q = host.getBoundingClientRect(), p = box.getBoundingClientRect();
    host.insertAdjacentHTML('afterbegin', `<svg class="place-back" data-key="${key}" aria-hidden="true">${sky(W, H, { x: p.left - q.left, y: p.top - q.top, w: p.width, h: p.height }, W <= 900, lilac)}</svg>`);
  }
  let waiting = false;
  function soon() { if (waiting) return; waiting = true; requestAnimationFrame(function () { waiting = false; draw(); }); }
  function start() {
    const main = document.querySelector('.adventure-page'); if (!main) return;
    new MutationObserver(soon).observe(main, { childList: true, subtree: true });
    if (window.ResizeObserver) new ResizeObserver(soon).observe(main);
    soon();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
