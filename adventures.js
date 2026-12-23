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
        objective: 'Give clear advice so they heal smoothly away from screens.',
        question: 'Next step: What offline recovery mission do you prescribe?',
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
        objective: 'Test a lightweight tool idea away from the screen.',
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
        '<button type="button" id="room-back-btn" class="button button-white">' + drawSmallIcon('arrow-left', 'small-icon') + '<span>Back</span></button>' +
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
      if (result.peopleHidden) noticeMessage = 'We hid the people in your photo. Only your objects go to Hoot!';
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
      objective: 'Score a clean hit on the guarded top cup using your non-dominant hand or a wall bounce!',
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
    objective: 'Celebrate what you learned and try an offline version of this role!',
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
async function scanAndCropImage(imageObj) {
  if (!imageObj || !imageObj.previewUrl) {
    return { ok: true, objects: [], croppedBase64: '', mimeType: '' };
  }

  if (imageObj.source === 'sample') {
    return {
      ok: true,
      objects: ['paper cups', 'rolled socks', 'cardboard'],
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
      '1) Check if it has personal info (any uncovered person, face, body, or hand clearly visible, ID cards, phone numbers, addresses, school logos) or unsafe items (weapons, knives, alcohol, chemicals). If any person or unsafe item shows, set "safe" to false. ' +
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
      'Age 9-10 (Clever Builders — Physical + Brain): Combine a real physical skill (precision sliding/tossing, non-dominant hand control, steady balance, one-foot hold, or timed setup) ' +
      'WITH a real intellectual challenge (3- to 5-step memory chains, logical deduction, secret rule/pattern cracking, spatial planning, or exact prediction vs. real measurement). ' +
      'Include a meaningful risk-reward choice, limited moves/seconds, and a real penalty for guessing wrong or dropping. NEVER write babyish counting, pointing, or single-step filler.'
    );
  }
  if (ageGroup === '11-12') {
    return (
      'Age 11-12 (Master Solvers — Tough Physical + Strategy): Combine demanding physical coordination (tight target control, eyes-closed spatial recall, non-dominant hand/one-foot handicap, precision engineering/balancing, or speed vs. accuracy trade-offs) ' +
      'WITH multi-step strategy (deduction/bluffing, resource/move limits, tactical blocking, math/distance estimation under pressure, or escalating constraint puzzles). ' +
      'Add a sharp setback when a player misses (lose a point, add a handicap, or shorten the next timer) and make each round clearly tougher than the last.'
    );
  }
  if (ageGroup === '6-12') {
    return (
      'Age 6-12 (Mixed Crew — Active + Clever): Build an exciting physical + brain challenge (precision aim, balance test, sneaky swap memory, secret pattern, or distance/time bet) ' +
      'that younger kids can grasp right away, PLUS a built-in harder rule or stricter limit for older kids (smaller target, fewer tries, non-dominant hand, or longer memory sequence) so everyone feels genuinely challenged.'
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
var HOOT_VOICE_WAIT_MS = 4000;

// Hoot's fixed show lines (no AI needed, so they need no signature).
// Keep these exactly the same as FIXED_LINES in lib/voice-signing.js.
var HOOT_FIXED_LINES = {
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
    'Ding, ding! Time\'s up! Tap a button to tell me how it went!',
    'Time\'s up! Did you make it? Tap a button!',
    'Whoa, time\'s up! Tell me what happened!',
    'Beep, beep! Time\'s up! How did it go?'
  ],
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
  ]
};
// Backup warm-up wiggles, used when the AI's own warm-ups are missing (every show uses a different one)
// Hoot's short lines in the Young Inventors Lab (fixed, so they need no signature).
// Keep these in FIXED_LINES in lib/voice-signing.js too.
var HOOT_LAB_LINES = {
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
    'دينغ دينغ! انتهى الوقت! اضغط زرًا وأخبرني كيف جرى الأمر!',
    'انتهى الوقت! هل نجحت؟ اضغط زرًا!',
    'بيب بيب! انتهى الوقت! كيف كانت المحاولة؟'
  ],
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

// Voices the kids can pick for Hoot. Keep the ids the same as HOOT_VOICES in lib/voice-signing.js.
var HOOT_VOICE_CHOICES = [
  { id: 'Leda', name: 'Leda', about: 'young and bubbly' },
  { id: 'Zephyr', name: 'Zephyr', about: 'bright and sunny' },
  { id: 'Puck', name: 'Puck', about: 'upbeat and playful' },
  { id: 'Fenrir', name: 'Fenrir', about: 'super excited' },
  { id: 'Sadachbia', name: 'Sadachbia', about: 'lively and fun' },
  { id: 'Achird', name: 'Achird', about: 'friendly and kind' },
  { id: 'Sulafat', name: 'Sulafat', about: 'warm and cosy' },
  { id: 'Vindemiatrix', name: 'Vindemiatrix', about: 'soft and gentle' }
];
var hootVoiceChoice = (function () {
  try {
    var saved = localStorage.getItem('kidventure-hoot-voice');
    return HOOT_VOICE_CHOICES.some(function (v) { return v.id === saved; }) ? saved : HOOT_VOICE_CHOICES[0].id;
  } catch (err) {
    return HOOT_VOICE_CHOICES[0].id;
  }
})();

function setHootVoiceChoice(id) {
  if (!HOOT_VOICE_CHOICES.some(function (v) { return v.id === id; })) return;
  hootVoiceChoice = id;
  try { localStorage.setItem('kidventure-hoot-voice', id); } catch (err) {}
}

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

function peekHootLine(key) {
  var line = hootLineSet()[key];
  return Array.isArray(line) ? hootBagPeek('line-' + key, line) : line;
}

// The line to say now; a different one is lined up for next time
function nextHootLine(key) {
  var line = hootLineSet()[key];
  return Array.isArray(line) ? hootBagNext('line-' + key, line) : line;
}

// A kind name for one player, or for everyone together
function soloNames() { return hootLanguage === 'ar' ? HOOT_SOLO_NAMES_AR : HOOT_SOLO_NAMES; }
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
    try {
      var accessToken = typeof getAccessToken === 'function' ? await getAccessToken() : '';
      if (!accessToken) return '';
      var response = await fetch(KIDVENTURE_VOICE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + accessToken },
        body: JSON.stringify({ text: text, token: token || '', player: playerLabel || 'Superstar', voice: voice })
      });
      var type = response.headers.get('Content-Type') || '';
      if (!response.ok || type.indexOf('audio/') !== 0) return '';
      return URL.createObjectURL(await response.blob());
    } catch (err) {
      return '';
    }
  })();

  // Let a failed clip be tried again later
  hootVoiceClips[clipKey].then(function (url) {
    if (!url) delete hootVoiceClips[clipKey];
  });
  return hootVoiceClips[clipKey];
}

// Starts downloading lines: the first one right away, then the rest.
// items: [{ text, token, player }]
function preloadHootVoice(items) {
  if (!Array.isArray(items) || !items.length) return;
  loadHootClip(items[0].text, items[0].token, items[0].player).then(function () {
    for (var i = 1; i < items.length; i++) {
      loadHootClip(items[i].text, items[i].token, items[i].player);
    }
  });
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

// Backup plan: read the line with the browser's own voice
function speakWithBrowserVoice(text, myPlayId) {
  return new Promise(function (resolve) {
    if (!('speechSynthesis' in window) || myPlayId !== hootVoicePlayId) return resolve();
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
      var safetyTimer = setTimeout(resolve, 15000);
      utterance.onend = utterance.onerror = function () {
        clearTimeout(safetyTimer);
        resolve();
      };
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utterance);
    } catch (err) {
      resolve();
    }
  });
}

// Says one line. Resolves when Hoot finishes talking (or is stopped).
// playerLabel fills in {player}: "Player 1" ... "Player 8" or "Superstar".
async function hootSay(text, token, playerLabel) {
  // Background music gets quieter while Hoot talks
  var talking = hootSayNow(text, token, playerLabel);
  var myId = hootVoicePlayId;
  hootMusicDuck(true);
  try {
    return await talking;
  } finally {
    if (myId === hootVoicePlayId) hootMusicDuck(false);
  }
}

async function hootSayNow(text, token, playerLabel) {
  stopHootVoice();
  var myPlayId = hootVoicePlayId;
  if (!text) return;
  var spoken = fillHootPlayer(text, playerLabel);

  var url = '';
  if (token || isHootFixedLine(text)) {
    url = await Promise.race([
      loadHootClip(text, token, playerLabel),
      new Promise(function (resolve) { setTimeout(function () { resolve(''); }, HOOT_VOICE_WAIT_MS); })
    ]);
  }
  if (myPlayId !== hootVoicePlayId) return;

  if (!url) {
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
      speakWithBrowserVoice(spoken, myPlayId).then(resolve);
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
      playing.catch(useBackupVoice);
    }
  });
}

// Stops whatever Hoot is saying right now
function stopHootVoice() {
  hootVoicePlayId = hootVoicePlayId + 1;
  if (hootVoiceAudio && !hootVoiceAudio.paused) {
    hootVoiceAudio.pause();
  }
  if (hootVoiceFinish) {
    hootVoiceFinish();
  }
  if ('speechSynthesis' in window) {
    try { window.speechSynthesis.cancel(); } catch (err) {}
  }
}

// Frees the downloaded clips (call when starting a brand new game)
function clearHootVoice() {
  stopHootVoice();
  Object.keys(hootVoiceClips).forEach(function (text) {
    hootVoiceClips[text].then(function (url) {
      if (url) URL.revokeObjectURL(url);
    });
  });
  hootVoiceClips = {};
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
var MAX_ANIMATION_ITEMS = 6;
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
var ANIMATION_DRAWINGS = {
  sock: '<path d="M38 8h26v46c0 6 2 10 8 14l10 7c8 6 4 21-8 19c-4 0-9-2-13-5L36 76c-6-5-8-10-8-18V8z" fill="#F8B9D5" ' + DRAW_INK + '/>' +
    '<path d="M36 8h30v12H36z" fill="#FFFFFF" ' + DRAW_INK + '/><path d="M37 32h28M37 44h28" stroke="#FF8CB8" stroke-width="5"/>' +
    '<path d="M60 80c6 2 12 8 10 14" fill="none" stroke="#FF8CB8" stroke-width="5" stroke-linecap="round"/>',
  ball: DRAW_SHADOW +
    '<circle cx="50" cy="54" r="37" fill="#FFE58F"/>' +
    '<path d="M50 17A37 37 0 0 0 50 91C30 74 30 34 50 17z" fill="#A9D9FA"/>' +
    '<path d="M50 17A37 37 0 0 1 50 91C70 74 70 34 50 17z" fill="#F8B9D5"/>' +
    '<path d="M50 17C30 34 30 74 50 91M50 17C70 34 70 74 50 91" fill="none" stroke="#514168" stroke-width="3.4" stroke-linecap="round"/>' +
    '<circle cx="50" cy="54" r="37" fill="none" ' + DRAW_INK + '/>' +
    '<circle cx="50" cy="54" r="7.5" fill="#FFFFFF" stroke="#514168" stroke-width="3.4"/>' +
    '<path d="M26 32q8-10 18-12" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity=".85"/>',
  book: '<path d="M14 26l36 8v60l-36-8z" fill="#A9D9FA" ' + DRAW_INK + '/><path d="M86 26l-36 8v60l36-8z" fill="#7FB7EE" ' + DRAW_INK + '/>' +
    '<path d="M20 34l24 5M20 44l24 5M20 54l18 4" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M60 52l14-3v14l-14 3z" fill="#FFE58F" stroke="#514168" stroke-width="2.6" stroke-linejoin="round"/>',
  spoon: DRAW_SHADOW + '<path d="M45 90l3-44h6l3 44q0 5-6 5t-6-5z" fill="#DCC6F5" ' + DRAW_INK + '/>' +
    '<ellipse cx="51" cy="28" rx="16" ry="21" fill="#DCC6F5" ' + DRAW_INK + '/><ellipse cx="51" cy="29" rx="9" ry="13" fill="#C7B3EC"/>' +
    '<path d="M42 20q3-6 8-7" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/><path d="M51 58v26" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity=".8"/>',
  bowl: DRAW_SHADOW + '<path d="M10 46h80c0 26-18 46-40 46S10 72 10 46z" fill="#A7E8C6" ' + DRAW_INK + '/>' +
    '<ellipse cx="50" cy="46" rx="40" ry="8" fill="#D8F5E6" ' + DRAW_INK + '/><path d="M24 62q6 14 20 20" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>',
  plate: DRAW_SHADOW +
    '<ellipse cx="50" cy="70" rx="44" ry="19" fill="#FFFFFF" ' + DRAW_INK + '/>' +
    '<ellipse cx="50" cy="68" rx="34" ry="13.5" fill="none" stroke="#DCC6F5" stroke-width="3"/>' +
    '<ellipse cx="50" cy="67" rx="25" ry="9" fill="#F6F2FC" stroke="#C7C1DA" stroke-width="2.6"/>' +
    '<path d="M20 62q10-6 20-7" fill="none" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round" opacity=".9"/>',
  pillow: DRAW_SHADOW +
    '<path d="M12 42q-4-14 10-14q28 4 56 0q14 0 10 14q-4 18 0 36q4 14-10 14q-28-4-56 0q-14 0-10-14q4-18 0-36z" fill="#DCC6F5" ' + DRAW_INK + '/>' +
    '<path d="M18 36q4-4 12-4q20 3 40 0" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity=".65"/>' +
    '<rect x="20" y="37" width="60" height="46" rx="10" fill="none" stroke="#B79BE0" stroke-width="2.4" stroke-dasharray="4 4"/>' +
    '<path d="M50 53c-4-5-12-1-7 6l7 7 7-7c5-7-3-11-7-6z" fill="#F8B9D5" stroke="#514168" stroke-width="2.6"/>',
  teddy: DRAW_SHADOW +
    '<circle cx="27" cy="20" r="10" fill="#D9A066" ' + DRAW_INK + '/><circle cx="73" cy="20" r="10" fill="#D9A066" ' + DRAW_INK + '/>' +
    '<circle cx="27" cy="20" r="5" fill="#F2D2A9"/><circle cx="73" cy="20" r="5" fill="#F2D2A9"/>' +
    '<circle cx="26" cy="80" r="9" fill="#D9A066" ' + DRAW_INK + '/><circle cx="74" cy="80" r="9" fill="#D9A066" ' + DRAW_INK + '/>' +
    '<circle cx="26" cy="80" r="4.5" fill="#F8B9D5"/><circle cx="74" cy="80" r="4.5" fill="#F8B9D5"/>' +
    '<ellipse cx="50" cy="74" rx="25" ry="20" fill="#D9A066" ' + DRAW_INK + '/><ellipse cx="50" cy="76" rx="13" ry="11" fill="#F2D2A9"/>' +
    '<circle cx="50" cy="36" r="22" fill="#D9A066" ' + DRAW_INK + '/><ellipse cx="50" cy="44" rx="10.5" ry="7.5" fill="#F2D2A9"/>' +
    '<ellipse cx="36" cy="41" rx="4.2" ry="2.6" fill="#F8B9D5" opacity=".75"/><ellipse cx="64" cy="41" rx="4.2" ry="2.6" fill="#F8B9D5" opacity=".75"/>' +
    '<circle cx="42" cy="33" r="3.2" fill="#514168"/><circle cx="58" cy="33" r="3.2" fill="#514168"/><circle cx="43" cy="32" r="1.1" fill="#FFFFFF"/><circle cx="59" cy="32" r="1.1" fill="#FFFFFF"/>' +
    '<ellipse cx="50" cy="41" rx="3.8" ry="2.8" fill="#514168"/><path d="M46 47q4 3.5 8 0" fill="none" stroke="#514168" stroke-width="2.6" stroke-linecap="round"/>' +
    '<path d="M41 58l9 5 9-5-9-4z" fill="#FF8CB8" stroke="#514168" stroke-width="2.4" stroke-linejoin="round"/>',
  block: DRAW_SHADOW + '<path d="M18 36l32-14 32 14v42L50 94 18 78z" fill="#FFD8BC" ' + DRAW_INK + '/><path d="M18 36l32 14 32-14M50 50v44" fill="none" ' + DRAW_INK + '/>' +
    '<path d="M18 36l32-14 32 14-32 14z" fill="#FFE58F" ' + DRAW_INK + '/>' +
    '<text x="34" y="78" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="22" fill="#FF8C5A">A</text>' +
    '<text x="66" y="78" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="22" fill="#7FB7EE">B</text>',
  brick: DRAW_SHADOW + '<rect x="12" y="46" width="76" height="46" rx="5" fill="#FF9F9F" ' + DRAW_INK + '/>' +
    [24, 50, 76].map(function (x) { return '<rect x="' + (x - 9) + '" y="32" width="18" height="14" rx="4" fill="#FFB8B8" ' + DRAW_INK + '/>'; }).join('') +
    '<path d="M20 58v24" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity=".7"/>',
  paper: DRAW_SHADOW + '<path d="M22 10h40l18 18v66H22z" fill="#FFFFFF" ' + DRAW_INK + '/><path d="M62 10v18h18" fill="#F0ECF8" ' + DRAW_INK + '/>' +
    '<path d="M32 42h36M32 54h36M32 66h36M32 78h24" stroke="#C7C1DA" stroke-width="4" stroke-linecap="round"/>',
  paperball: DRAW_SHADOW +
    '<path d="M50 20l18 7 14 17-3 22-14 18-20 6-18-8-10-18 3-20 12-16z" fill="#FFFFFF" ' + DRAW_INK + '/>' +
    '<path d="M50 22l16 7 12 15-3 20-12 15-16 4 8-22-5-16z" fill="#F2EEF8"/>' +
    '<path d="M36 34l14 14 18-20M50 48l-6 22 22 4M28 56l16 14M50 48l28-4" fill="none" stroke="#B7AED0" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M28 36l8-6" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>',
  box: DRAW_SHADOW + '<path d="M14 40h72v52H14z" fill="#E8B87A" ' + DRAW_INK + '/><path d="M14 40l-8-14h34l10 14M86 40l8-14H60L50 40" fill="#D9A066" ' + DRAW_INK + '/>' +
    '<path d="M44 40v20h12V40" fill="#F2D2A9" stroke="#514168" stroke-width="3"/><path d="M26 76h18" stroke="#B87A3A" stroke-width="4" stroke-linecap="round"/>',
  bottle: DRAW_SHADOW + '<rect x="40" y="6" width="20" height="12" rx="3" fill="#7FB7EE" ' + DRAW_INK + '/>' +
    '<path d="M42 18h16v8c10 4 14 12 14 22v40c0 4-3 6-6 6H34c-3 0-6-2-6-6V48c0-10 4-18 14-22z" fill="#D7EEFC" ' + DRAW_INK + '/>' +
    '<path d="M28 54h44v20H28z" fill="#A7E8C6" ' + DRAW_INK + '/><path d="M36 34q-4 6-4 14" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>',
  toycar: '<ellipse cx="50" cy="94" rx="42" ry="4" fill="#514168" opacity=".15"/>' +
    '<path d="M8 78V60q0-6 6-8l12-2 12-18h28l12 18 8 2q6 2 6 8v18z" fill="#FF8DA1" ' + DRAW_INK + '/>' +
    '<path d="M10 66h80v6H10z" fill="#FFE58F"/>' +
    '<path d="M42 38h10v14H32zM58 38h8l8 14H58z" fill="#D7EEFC" stroke="#514168" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M38 42l6 6M62 42l6 6" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity=".8"/>' +
    '<circle cx="28" cy="80" r="10.5" fill="#514168"/><circle cx="72" cy="80" r="10.5" fill="#514168"/>' +
    '<circle cx="28" cy="80" r="5" fill="#E6E1F0"/><circle cx="72" cy="80" r="5" fill="#E6E1F0"/>' +
    '<circle cx="88" cy="60" r="3.8" fill="#FFE58F" stroke="#514168" stroke-width="1.8"/><rect x="8" y="60" width="6" height="6" rx="2" fill="#FFFFFF" opacity=".7"/>',
  crayon: DRAW_SHADOW + '<path d="M38 92V34h24v58z" fill="#A7E8C6" ' + DRAW_INK + '/><path d="M38 34l6-18q6-8 12 0l6 18z" fill="#6CC46A" ' + DRAW_INK + '/>' +
    '<path d="M38 50h24M38 76h24" stroke="#514168" stroke-width="3"/><path d="M42 58h16v10H42z" fill="#FFFFFF" opacity=".7"/>',
  shoe: '<ellipse cx="50" cy="94" rx="44" ry="4" fill="#514168" opacity=".15"/>' +
    '<path d="M8 88V60q0-6 6-6h20q6 0 10 8l10 12q8 4 24 6q14 2 14 10z" fill="#A9D9FA" ' + DRAW_INK + '/>' +
    '<path d="M74 79q18 2 18 9H74z" fill="#FFFFFF" stroke="#514168" stroke-width="2.6"/>' +
    '<path d="M8 82h84v8H8z" fill="#FFFFFF" ' + DRAW_INK + '/><path d="M16 74q8-2 14 4" fill="none" stroke="#FF8CB8" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M40 62l8-4M46 68l8-4M52 74l8-4" stroke="#FFFFFF" stroke-width="3.6" stroke-linecap="round"/>',
  hat: DRAW_SHADOW +
    '<ellipse cx="50" cy="81" rx="44" ry="10.5" fill="#FFE58F" ' + DRAW_INK + '/>' +
    '<path d="M24 80c0-34 10-46 26-46s26 12 26 46z" fill="#FFE58F" ' + DRAW_INK + '/>' +
    '<path d="M34 46q6-8 14-8" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity=".75"/>' +
    '<path d="M25 69q25 8 50 0v9q-25 8-50 0z" fill="#FF8CB8" stroke="#514168" stroke-width="3"/>' +
    '<circle cx="72" cy="70" r="5" fill="#FFFFFF" stroke="#514168" stroke-width="2.2"/>',
  towel: DRAW_SHADOW +
    '<rect x="16" y="34" width="68" height="58" rx="6" fill="#A7E8C6" ' + DRAW_INK + '/>' +
    '<path d="M16 34q34-16 68 0v14q-34 8-68 0z" fill="#D8F5E6" ' + DRAW_INK + '/>' +
    '<path d="M16 72h68M16 82h68" stroke="#FFFFFF" stroke-width="4.5"/>' +
    '<path d="M24 44v34" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity=".55"/>',
  duck: DRAW_SHADOW + '<path d="M14 66q0-14 18-14h14q2-10 8-16q-12-10 0-22q14-10 24 4q6 10-2 18q14 2 14 20q0 26-40 26q-36 0-36-16z" fill="#FFE58F" ' + DRAW_INK + '/>' +
    '<path d="M80 26l14 4-14 6z" fill="#FF9F45" ' + DRAW_INK + '/><circle cx="70" cy="24" r="3.4" fill="#514168"/>' +
    '<path d="M34 66q14 10 30 0" fill="none" stroke="#F2B640" stroke-width="5" stroke-linecap="round"/>',
  cards: DRAW_SHADOW + '<rect x="16" y="22" width="44" height="64" rx="6" fill="#FFFFFF" transform="rotate(-10 38 54)" ' + DRAW_INK + '/>' +
    '<rect x="42" y="24" width="44" height="64" rx="6" fill="#FFFFFF" transform="rotate(8 64 56)" ' + DRAW_INK + '/>' +
    '<path d="M64 52c-4-6-14-2-8 6l8 8 8-8c6-8-4-12-8-6z" fill="#FF6B9A" stroke="#514168" stroke-width="2.4"/><path d="M28 48l6-8 6 8-6 8z" fill="#7FB7EE" stroke="#514168" stroke-width="2.4" stroke-linejoin="round"/>',
  dice: DRAW_SHADOW +
    '<path d="M26 24h52q8 0 10 8l-6 14H18z" fill="#EFEAF6" ' + DRAW_INK + '/>' +
    '<rect x="18" y="32" width="60" height="58" rx="12" fill="#FFFFFF" ' + DRAW_INK + '/>' +
    '<path d="M26 40q12-4 24-4" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>' +
    '<circle cx="33" cy="47" r="6" fill="#FF6B9A"/><circle cx="48" cy="61" r="6" fill="#FF6B9A"/><circle cx="63" cy="75" r="6" fill="#FF6B9A"/>' +
    '<circle cx="44" cy="27" r="2.6" fill="#7FB7EE"/><circle cx="60" cy="27" r="2.6" fill="#7FB7EE"/>',
  yarn: DRAW_SHADOW + '<circle cx="50" cy="58" r="34" fill="#F8B9D5" ' + DRAW_INK + '/>' +
    '<path d="M22 44q28 4 50 36M26 72q20-30 52-28M40 26q10 30 0 64M62 28q-12 24 14 50" fill="none" stroke="#FF8CB8" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M84 66q10 12 2 26" fill="none" stroke="#514168" stroke-width="3" stroke-linecap="round"/>',
  apple: DRAW_SHADOW + '<path d="M50 32c-10-8-36-6-36 24c0 24 16 38 26 38c4 0 6-2 10-2s6 2 10 2c10 0 26-14 26-38c0-30-26-32-36-24z" fill="#FF8080" ' + DRAW_INK + '/>' +
    '<path d="M50 32q0-14 6-20" fill="none" ' + DRAW_INK + '/><path d="M54 22q12-12 22-4q-10 12-22 4z" fill="#6CC46A" ' + DRAW_INK + '/>' +
    '<path d="M26 50q2-8 8-10" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>',
  // a bunch of two bananas: curved, with green-brown stems, brown tips, a ridge and a shine
  banana: DRAW_SHADOW +
    '<path d="M20 36q6 42 44 44q22 0 28-20q-14 9-30 7q-26-3-34-33z" fill="#F2C94C" ' + DRAW_INK + '/>' +
    '<path d="M12 48q6 44 46 44q26 0 34-22q-14 10-34 8q-28-3-38-32z" fill="#FFE066" ' + DRAW_INK + '/>' +
    '<path d="M18 58q10 26 40 28" fill="none" stroke="#F2B640" stroke-width="3.4" stroke-linecap="round"/>' +
    '<path d="M24 66q10 14 26 16" fill="none" stroke="#FFFFFF" stroke-width="4.4" stroke-linecap="round" opacity=".8"/>' +
    '<path d="M88 64l4-14 6 2-3 14z" fill="#9CBF5A" ' + DRAW_INK + '/>' +
    '<ellipse cx="13" cy="47" rx="3.4" ry="4" fill="#7A5230"/><ellipse cx="21" cy="35" rx="3" ry="3.6" fill="#7A5230"/>',
  orange: DRAW_SHADOW + '<circle cx="50" cy="58" r="34" fill="#FFB35C" ' + DRAW_INK + '/><path d="M50 24q2-8 8-10q2 8-8 10z" fill="#6CC46A" ' + DRAW_INK + '/>' +
    '<circle cx="40" cy="50" r="1.8" fill="#F2913B"/><circle cx="60" cy="64" r="1.8" fill="#F2913B"/><circle cx="54" cy="44" r="1.8" fill="#F2913B"/>' +
    '<path d="M28 50q2-10 10-14" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>',
  dinosaur: DRAW_SHADOW +
    '<path d="M10 70q14-4 24-14q6-30 30-30q18 0 22 14q2 10-8 12h-10q2 20-6 30v10h-10v-8h-8v8H34v-12q-14 0-24-10z" fill="#A7E8C6" ' + DRAW_INK + '/>' +
    '<ellipse cx="52" cy="68" rx="9" ry="12" fill="#D8F5E6"/>' +
    '<circle cx="74" cy="36" r="3.4" fill="#514168"/><circle cx="75" cy="35" r="1.1" fill="#FFFFFF"/>' +
    '<ellipse cx="70" cy="43" rx="4" ry="2.4" fill="#F8B9D5" opacity=".75"/>' +
    '<path d="M74 45q6 3 10-1" fill="none" stroke="#514168" stroke-width="2.2" stroke-linecap="round"/>' +
    '<path d="M40 30l4-8 6 6 4-8 6 6" fill="none" stroke="#6CC46A" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
  bucket: DRAW_SHADOW + '<path d="M18 36h64l-8 56H26z" fill="#A9D9FA" ' + DRAW_INK + '/><ellipse cx="50" cy="36" rx="32" ry="7" fill="#D7EEFC" ' + DRAW_INK + '/>' +
    '<path d="M18 36q32-40 64 0" fill="none" ' + DRAW_INK + '/><path d="M24 58h52" stroke="#FFE58F" stroke-width="6"/>',
  mug: DRAW_SHADOW +
    '<path d="M68 38h10q16 0 16 18t-16 18H68" fill="none" stroke="#514168" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M68 38h10q16 0 16 18t-16 18H68" fill="none" stroke="#A9D9FA" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M18 26h50v50q0 16-16 16H34q-16 0-16-16z" fill="#A9D9FA" ' + DRAW_INK + '/>' +
    '<ellipse cx="43" cy="26" rx="25" ry="7" fill="#FFFFFF" ' + DRAW_INK + '/>' +
    '<ellipse cx="43" cy="27" rx="19" ry="4" fill="#9E6A43"/>' +
    '<path d="M19 52h48" stroke="#FFFFFF" stroke-width="5" opacity=".75"/>' +
    '<path d="M28 38v36" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round" opacity=".65"/>',
  cup: '' // filled below: the same drawn cup the app already uses
};
ANIMATION_DRAWINGS.cup = drawAnimationCup(ANIMATION_CUP_COLORS.blue).replace(/^<svg[^>]*>|<\/svg>$/g, '');
var ANIMATION_DRAWING_NAMES = Object.keys(ANIMATION_DRAWINGS);

// Words in an item's name that match a drawing (English and Arabic). More specific names (like mug) come first.
var DRAWING_WORDS = {
  mug: ['mug', 'coffee cup', 'tea cup', 'teacup'],
  sock: ['sock', 'جورب', 'شراب'], ball: ['ball', 'كرة'], book: ['book', 'notebook', 'كتاب', 'دفتر'], spoon: ['spoon', 'ملعقة'],
  bowl: ['bowl', 'وعاء', 'زبدية'], plate: ['plate', 'صحن'], pillow: ['pillow', 'cushion', 'وسادة', 'مخدة'],
  teddy: ['teddy', 'stuffed', 'plush', 'soft toy', 'دبدوب', 'دمية'], block: ['block', 'cube', 'مكعب'], brick: ['lego', 'brick', 'ليغو'],
  paperball: ['paper ball', 'crumpled'], paper: ['sheet of paper', 'paper', 'sticky note', 'ورق'], box: ['box', 'carton', 'صندوق', 'علبة'],
  bottle: ['bottle', 'زجاجة', 'قنينة'], toycar: ['toy car', 'car', 'truck', 'سيارة'], crayon: ['crayon', 'marker', 'تلوين'],
  shoe: ['shoe', 'slipper', 'sneaker', 'حذاء'], hat: ['top hat', 'sun hat', 'straw hat', 'hat', 'قبعة'], towel: ['dish cloth', 'washcloth', 'towel', 'napkin', 'منشفة'],
  duck: ['duck', 'بطة'], cards: ['playing card', 'cards', 'ورق اللعب'], dice: ['dice', 'die', 'نرد'], yarn: ['yarn', 'wool', 'صوف'],
  apple: ['apple', 'تفاح'], banana: ['banana', 'موز'], orange: ['orange', 'برتقال'], dinosaur: ['dinosaur', 'dino', 'ديناصور'],
  bucket: ['bucket', 'pail', 'دلو'], cup: ['cup', 'كوب']
};
// Emoji the AI might still send, and the drawing that replaces each one
var DRAWING_EMOJI = {
  '🧦': 'sock', '⚽': 'ball', '🏀': 'ball', '🎾': 'ball', '⚾': 'ball', '🏐': 'ball', '📕': 'book', '📗': 'book', '📘': 'book', '📙': 'book', '📚': 'book', '📖': 'book', '📓': 'book',
  '🥄': 'spoon', '🥣': 'bowl', '🍽': 'plate', '🧸': 'teddy', '🧱': 'brick', '📄': 'paper', '📃': 'paper', '📝': 'paper', '📦': 'box', '🧴': 'bottle', '🍼': 'bottle',
  '🚗': 'toycar', '🚙': 'toycar', '🏎': 'toycar', '🚕': 'toycar', '🖍': 'crayon', '👟': 'shoe', '👞': 'shoe', '🥿': 'shoe', '🧢': 'hat', '👒': 'hat', '🎩': 'hat',
  '🦆': 'duck', '🃏': 'cards', '🎴': 'cards', '🎲': 'dice', '🧶': 'yarn', '🍎': 'apple', '🍏': 'apple', '🍌': 'banana', '🍊': 'orange', '🦕': 'dinosaur', '🦖': 'dinosaur', '🪣': 'bucket', '🥤': 'cup', '☕': 'mug'
};
// More ready drawings, so fewer objects need the AI's shapes
(function () {
  var I = DRAW_INK, S = DRAW_SHADOW;
  var more = {
    tshirt: S + '<path d="M34 16l-24 14 10 18 10-5v49h40V43l10 5 10-18-24-14q-6 10-16 10t-16-10z" fill="#A9D9FA" ' + I + '/>' +
      '<path d="M40 16q10 8 20 0" fill="none" ' + I + '/><path d="M50 56l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#FFE58F" stroke="#514168" stroke-width="2.4" stroke-linejoin="round"/>',
    glove: S + '<path d="M30 94V56l-8-22q-2-8 5-9q5 0 7 7l4 12V18q0-7 6-7t6 7v20V12q0-7 6-7t6 7v28V18q0-7 6-7t6 7v40q0 20-10 28v8z" fill="#F8B9D5" ' + I + '/>' +
      '<path d="M30 84h40" stroke="#FFFFFF" stroke-width="5"/>',
    puzzle: S + '<path d="M18 40h18q-6-14 8-16t10 16h18v18q14-6 16 8t-16 10v18H18V76q14 4 14-10t-14-8z" fill="#A7E8C6" ' + I + '/>' +
      '<circle cx="40" cy="62" r="4" fill="#FFFFFF" opacity=".7"/>',
    doll: '<ellipse cx="50" cy="95" rx="28" ry="3.8" fill="#514168" opacity=".14"/>' +
      // Puffy twin braided pigtails behind head
      '<path d="M35 30c-9-1-14 7-11 16c2 6-1 11 4 14c6 3 12-4 10-12c-1-5 1-10-3-18z" fill="#B87344" stroke="#514168" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<path d="M65 30c9-1 14 7 11 16c-2 6 1 11-4 14c-6 3-12-4-10-12c1-5-1-10 3-18z" fill="#B87344" stroke="#514168" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<path d="M27 42q4 2 8-1M28 50q4 2 7-1M73 42q-4 2-8-1M72 50q-4 2-7-1" fill="none" stroke="#8C5128" stroke-width="1.6" stroke-linecap="round"/>' +
      // Cute pink hair ribbon bows on pigtails
      '<path d="M34 32l-7-4v8zM34 32l5-3v6z" fill="#FF7EB8" stroke="#514168" stroke-width="1.6" stroke-linejoin="round"/><circle cx="34" cy="32" r="2.2" fill="#FF5BA4" stroke="#514168" stroke-width="1.4"/>' +
      '<path d="M66 32l7-4v8zM66 32l-5-3v6z" fill="#FF7EB8" stroke="#514168" stroke-width="1.6" stroke-linejoin="round"/><circle cx="66" cy="32" r="2.2" fill="#FF5BA4" stroke="#514168" stroke-width="1.4"/>' +
      // Legs, striped socks & Mary-Jane shoes
      '<rect x="41" y="75" width="6.5" height="14" rx="3" fill="#FFFFFF" stroke="#514168" stroke-width="2.2"/>' +
      '<rect x="52.5" y="75" width="6.5" height="14" rx="3" fill="#FFFFFF" stroke="#514168" stroke-width="2.2"/>' +
      '<path d="M41.5 80h5.5M41.5 84h5.5M53 80h5.5M53 84h5.5" stroke="#FF99C8" stroke-width="2"/>' +
      '<ellipse cx="43.5" cy="90" rx="5.5" ry="3.8" fill="#FF66AA" stroke="#514168" stroke-width="2.2"/>' +
      '<ellipse cx="56.5" cy="90" rx="5.5" ry="3.8" fill="#FF66AA" stroke="#514168" stroke-width="2.2"/>' +
      '<path d="M40.5 88.8q3 1.4 6 0M53.5 88.8q3 1.4 6 0" stroke="#514168" stroke-width="1.4" fill="none"/>' +
      // Outstretched cozy rounded arms (clean double-stroke)
      '<path d="M38 51Q28 55 26 63" fill="none" stroke="#514168" stroke-width="8.6" stroke-linecap="round"/>' +
      '<path d="M38 51Q28 55 26 63" fill="none" stroke="#FAD6BE" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M62 51Q72 55 74 63" fill="none" stroke="#514168" stroke-width="8.6" stroke-linecap="round"/>' +
      '<path d="M62 51Q72 55 74 63" fill="none" stroke="#FAD6BE" stroke-width="4" stroke-linecap="round"/>' +
      // Puffy short sleeves
      '<circle cx="37" cy="50" r="6" fill="#FFD1E6" stroke="#514168" stroke-width="2.2"/>' +
      '<circle cx="63" cy="50" r="6" fill="#FFD1E6" stroke="#514168" stroke-width="2.2"/>' +
      // Ruffled A-line cozy dress
      '<path d="M40 46h20l11 30q-5 4-10.5 0q-5 4-10.5 0q-5 4-10.5 0q-5 4-10.5 0z" fill="#FF9FC9" stroke="#514168" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M31.5 72q4.5 3.5 9 0q5 3.5 9.5 0q5 3.5 9.5 0q4.5 3.5 9 0" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>' +
      '<circle cx="43" cy="60" r="2.2" fill="#FFFFFF" opacity=".8"/><circle cx="57" cy="62" r="2.2" fill="#FFFFFF" opacity=".8"/><circle cx="49" cy="68" r="2.2" fill="#FFFFFF" opacity=".8"/><circle cx="61" cy="55" r="1.8" fill="#FFFFFF" opacity=".75"/>' +
      // White Peter Pan collar & tiny heart button
      '<path d="M42 46q4 6 8 2q4 4 8-2" fill="#FFFFFF" stroke="#514168" stroke-width="2" stroke-linejoin="round"/>' +
      '<circle cx="50" cy="53" r="2.2" fill="#FFE066" stroke="#514168" stroke-width="1.3"/>' +
      // Neck & cute oval head
      '<rect x="46.5" y="42" width="7" height="5" rx="2" fill="#FAD6BE" stroke="#514168" stroke-width="2"/>' +
      '<ellipse cx="50" cy="30.5" rx="14.5" ry="13.5" fill="#FAD6BE" stroke="#514168" stroke-width="2.5"/>' +
      // Cozy scalloped chestnut bangs & hair top
      '<path d="M35.5 29c0-11 7-17 14.5-17s14.5 6 14.5 17c-3-4-7-6-10-4c-2-3-7-3-9 0c-3-2-7 0-10 4z" fill="#B87344" stroke="#514168" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<path d="M41 18q9-4 17 0" fill="none" stroke="#D99B6C" stroke-width="2.2" stroke-linecap="round" opacity=".85"/>' +
      // Expressive kawaii eyes with white sparkles + rosy cheeks + smile
      '<circle cx="43.8" cy="31.5" r="2.7" fill="#514168"/><circle cx="56.2" cy="31.5" r="2.7" fill="#514168"/>' +
      '<circle cx="43" cy="30.6" r="1" fill="#FFFFFF"/><circle cx="55.4" cy="30.6" r="1" fill="#FFFFFF"/>' +
      '<ellipse cx="39.5" cy="35.2" rx="2.8" ry="1.6" fill="#FF8CB8" opacity=".65"/><ellipse cx="60.5" cy="35.2" rx="2.8" ry="1.6" fill="#FF8CB8" opacity=".65"/>' +
      '<path d="M47 36.8q3 3.2 6 0" fill="none" stroke="#D9537C" stroke-width="2" stroke-linecap="round"/>',
    robot: S + '<rect x="26" y="44" width="48" height="44" rx="8" fill="#C7C1DA" ' + I + '/><rect x="30" y="14" width="40" height="28" rx="8" fill="#DCC6F5" ' + I + '/>' +
      '<path d="M50 14V6" ' + I + '/><circle cx="50" cy="5" r="4" fill="#FF9F9F" ' + I + '/><circle cx="41" cy="28" r="4.4" fill="#7FB7EE"/><circle cx="59" cy="28" r="4.4" fill="#7FB7EE"/>' +
      '<rect x="38" y="56" width="24" height="12" rx="3" fill="#FFE58F" stroke="#514168" stroke-width="2.6"/><path d="M26 58H14M74 58h12" ' + I + '/>',
    train: '<ellipse cx="50" cy="94" rx="44" ry="4" fill="#514168" opacity=".15"/><path d="M10 82V40h34v42zM44 82V54h44v28z" fill="#FF9F9F" ' + I + '/>' +
      '<rect x="16" y="46" width="22" height="16" rx="3" fill="#D7EEFC" stroke="#514168" stroke-width="3"/><path d="M62 54V36h12v18" fill="#6F6A86" ' + I + '/><path d="M6 40h42" ' + I + '/>' +
      '<circle cx="24" cy="84" r="8" fill="#6F6A86" ' + I + '/><circle cx="56" cy="84" r="8" fill="#6F6A86" ' + I + '/><circle cx="78" cy="84" r="8" fill="#6F6A86" ' + I + '/>',
    umbrella: S + '<path d="M50 40v46q0 8-8 8t-8-8" fill="none" ' + I + '/><path d="M8 44q4-34 42-34t42 34q-7-6-14 0q-7-6-14 0q-7-6-14 0q-7-6-14 0q-7-6-14 0q-7-6-14 0z" fill="#DCC6F5" ' + I + '/>' +
      '<path d="M50 10q-14 14-14 34M50 10q14 14 14 34" fill="none" stroke="#514168" stroke-width="3"/>',
    backpack: S + '<path d="M22 44q0-28 28-28t28 28v42q0 8-8 8H30q-8 0-8-8z" fill="#FFD0A8" ' + I + '/><path d="M40 16q0-10 10-10t10 10" fill="none" ' + I + '/>' +
      '<rect x="32" y="56" width="36" height="26" rx="6" fill="#FFB35C" ' + I + '/><path d="M32 64h36" stroke="#514168" stroke-width="3"/>',
    basket: S + '<path d="M18 50q0-38 32-38t32 38" fill="none" stroke="#B87A3A" stroke-width="6" stroke-linecap="round"/><path d="M12 50h76l-8 44H20z" fill="#E8B87A" ' + I + '/>' +
      '<path d="M16 64h68M18 78h64M34 50l-2 44M50 50v44M66 50l2 44" stroke="#B87A3A" stroke-width="3"/>',
    sponge: S +
      '<rect x="14" y="42" width="72" height="48" rx="12" fill="#FFE58F" ' + I + '/>' +
      '<path d="M14 55h72V52q0-10-10-10H24q-10 0-10 10z" fill="#8AE0B5" ' + I + '/>' +
      '<path d="M22 48h28" stroke="#D8F5E6" stroke-width="3.6" stroke-linecap="round"/>' +
      '<path d="M22 50h2M34 50h2M46 50h2M58 50h2M70 50h2" stroke="#514168" stroke-width="2" stroke-linecap="round" opacity=".25"/>' +
      '<circle cx="29" cy="69" r="3.6" fill="#F2B640"/><circle cx="48" cy="78" r="4.2" fill="#F2B640"/><circle cx="68" cy="66" r="3" fill="#F2B640"/><circle cx="60" cy="80" r="2.2" fill="#F2B640"/><circle cx="38" cy="65" r="2" fill="#F2B640"/>' +
      '<path d="M20 79q4 4 10 4" fill="none" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round" opacity=".75"/>',
    toothbrush: S + '<path d="M10 82q0-8 8-8h50l4 6v4l-4 6H18q-8 0-8-8z" fill="#A9D9FA" ' + I + '/><rect x="66" y="70" width="24" height="12" rx="5" fill="#FFFFFF" ' + I + '/>' +
      '<path d="M70 70v-12M76 70v-14M82 70v-14M88 70v-12" stroke="#FF8CB8" stroke-width="4.4" stroke-linecap="round"/><path d="M70 60h18" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity=".7"/>' +
      '<path d="M20 79h28" stroke="#FFFFFF" stroke-width="3.6" stroke-linecap="round"/><circle cx="56" cy="82" r="3.4" fill="#7FB7EE"/>',
    comb: S + [16, 25, 34, 43, 52, 61, 70, 79].map(function (x) { return '<rect x="' + (x - 3) + '" y="58" width="7" height="32" rx="3.5" fill="#F8B9D5" ' + I + '/>'; }).join('') +
      '<path d="M8 60q0-12 12-12h60q12 0 12 12v4H8z" fill="#FF8CB8" ' + I + '/><path d="M18 54h40" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity=".8"/>',
    hairbrush: S + '<rect x="44" y="50" width="12" height="44" rx="6" fill="#DCC6F5" ' + I + '/><ellipse cx="50" cy="30" rx="24" ry="24" fill="#F8B9D5" ' + I + '/>' +
      '<g fill="#514168"><circle cx="42" cy="22" r="2"/><circle cx="50" cy="18" r="2"/><circle cx="58" cy="22" r="2"/><circle cx="42" cy="34" r="2"/><circle cx="50" cy="30" r="2"/><circle cx="58" cy="34" r="2"/><circle cx="50" cy="42" r="2"/></g>',
    tissuebox: S + '<rect x="14" y="46" width="72" height="46" rx="6" fill="#A9D9FA" ' + I + '/><ellipse cx="50" cy="52" rx="18" ry="4" fill="#7FB7EE"/>' +
      '<path d="M40 52q-4-20 8-28q4 14 12 8q2 12-6 20z" fill="#FFFFFF" ' + I + '/><path d="M24 74q8-6 16 0t16 0t16 0" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>',
    toiletroll: S +
      '<path d="M24 30v54q0 8 23 8t23-8V30z" fill="#FFFFFF" ' + I + '/>' +
      '<path d="M70 50l14 4q4 2 4 8v22q0 6-6 6H64q-6 0-6-5V60z" fill="#F6F2FC" ' + I + '/>' +
      '<path d="M62 68h22" stroke="#C7C1DA" stroke-width="2.6" stroke-dasharray="4 4" stroke-linecap="round"/>' +
      '<ellipse cx="47" cy="30" rx="23" ry="8.5" fill="#FFFFFF" ' + I + '/>' +
      '<ellipse cx="47" cy="30" rx="9.5" ry="3.8" fill="#D9A066" stroke="#514168" stroke-width="2.8"/>' +
      '<path d="M32 46v32" stroke="#E8E3F2" stroke-width="4" stroke-linecap="round"/>',
    paperplate: S +
      '<ellipse cx="50" cy="76" rx="43" ry="15" fill="#EEF2FA" ' + I + '/>' +
      '<ellipse cx="50" cy="64" rx="43" ry="16" fill="#FFFFFF" ' + I + '/>' +
      '<ellipse cx="50" cy="63" rx="33" ry="11.5" fill="none" stroke="#A9D9FA" stroke-width="2.8" stroke-dasharray="4 4" stroke-linecap="round"/>' +
      '<ellipse cx="50" cy="63" rx="24" ry="8" fill="#F7F5FC" stroke="#C7C1DA" stroke-width="2.6"/>' +
      '<path d="M22 57q10-5 20-6" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>',
    helicopter: S +
      '<path d="M24 84h44M30 84l4-12M58 84l-4-12M20 80q0 4 4 4M68 80q0 4-4 4" fill="none" ' + I + '/>' +
      '<path d="M60 54h24l7-14h6l-4 22H60z" fill="#FF9F9F" ' + I + '/>' +
      '<circle cx="91" cy="48" r="6" fill="#FFFFFF" opacity=".8" stroke="#514168" stroke-width="2.8"/>' +
      '<path d="M91 42v12M85 48h12" stroke="#514168" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M44 36v-12" ' + I + '/>' +
      '<path d="M12 24h64" stroke="#514168" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M14 24h60" stroke="#A9D9FA" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="44" cy="24" r="5" fill="#FFE58F" stroke="#514168" stroke-width="3"/>' +
      '<ellipse cx="42" cy="56" rx="24" ry="18" fill="#FF9F9F" ' + I + '/>' +
      '<path d="M20 56c0-10 8-16 18-16h4v18H20z" fill="#D7EEFC" stroke="#514168" stroke-width="3.2" stroke-linejoin="round"/>' +
      '<path d="M25 50q3-5 9-6" fill="none" stroke="#FFFFFF" stroke-width="3.6" stroke-linecap="round"/>' +
      '<rect x="44" y="54" width="12" height="10" rx="3" fill="#FFE58F" stroke="#514168" stroke-width="2.6"/>',
    eggcarton: S + '<path d="M8 64h84l-6 28H14z" fill="#E8D5B5" ' + I + '/>' +
      [22, 41, 60, 79].map(function (x) { return '<ellipse cx="' + x + '" cy="56" rx="8" ry="11" fill="#FFF4DC" ' + I + '/>'; }).join('') + '<path d="M8 64h84" ' + I + '/>',
    jar: S + '<rect x="28" y="12" width="44" height="14" rx="4" fill="#FF9F9F" ' + I + '/><path d="M26 26h48q6 0 6 8v52q0 8-8 8H28q-8 0-8-8V34q0-8 6-8z" fill="#D7EEFC" ' + I + '/>' +
      '<rect x="30" y="50" width="40" height="22" rx="4" fill="#FFFFFF" stroke="#514168" stroke-width="3"/><path d="M28 36v40" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>',
    lid: S + '<path d="M10 72q0-22 40-22t40 22v8q0 10-40 10T10 80z" fill="#FF9F9F" ' + I + '/><ellipse cx="50" cy="72" rx="40" ry="12" fill="#FFB8B8" ' + I + '/>' +
      '<rect x="38" y="54" width="24" height="12" rx="6" fill="#FFE58F" ' + I + '/><path d="M14 82q36 10 72 0" fill="none" stroke="#514168" stroke-width="2.6" stroke-dasharray="4 6" opacity=".45"/>' +
      '<path d="M22 70q8-6 18-7" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>',
    hoop: S + '<ellipse cx="50" cy="56" rx="40" ry="36" fill="none" stroke="#514168" stroke-width="13"/><ellipse cx="50" cy="56" rx="40" ry="36" fill="none" stroke="#FF8CB8" stroke-width="7" stroke-dasharray="14 10"/>' +
      '<ellipse cx="50" cy="56" rx="40" ry="36" fill="none" stroke="#FFE58F" stroke-width="7" stroke-dasharray="10 14" stroke-dashoffset="12"/>',
    frisbee: S + '<path d="M6 70q0 18 44 18t44-18" fill="#6CC46A" ' + I + '/><ellipse cx="50" cy="68" rx="44" ry="16" fill="#A7E8C6" ' + I + '/>' +
      '<ellipse cx="50" cy="66" rx="28" ry="9" fill="none" stroke="#6CC46A" stroke-width="3.4"/><path d="M40 66l4-4 6 3 6-3 4 4" fill="none" stroke="#FFFFFF" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M16 64q8-8 20-10" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/><circle cx="76" cy="62" r="3" fill="#FFE58F" stroke="#514168" stroke-width="2"/>',
    cereal: S + '<path d="M24 14h52v80H24z" fill="#FF9F9F" ' + I + '/><circle cx="50" cy="52" r="16" fill="#FFE58F" ' + I + '/><circle cx="44" cy="48" r="3" fill="#D9A066"/><circle cx="55" cy="56" r="3" fill="#D9A066"/>' +
      '<rect x="32" y="22" width="36" height="10" rx="3" fill="#FFFFFF"/>',
    milkcarton: S + '<path d="M28 34l6-18h32l6 18v58H28z" fill="#FFFFFF" ' + I + '/><path d="M28 34h44l-6-18" fill="#D7EEFC" ' + I + '/>' +
      '<path d="M28 58h44v18H28z" fill="#7FB7EE" stroke="#514168" stroke-width="3"/><path d="M42 16v-6h16v6" fill="none" ' + I + '/>',
    clock: S + '<circle cx="50" cy="54" r="38" fill="#FFFFFF" ' + I + '/><circle cx="50" cy="54" r="31" fill="none" stroke="#DCC6F5" stroke-width="5"/>' +
      '<path d="M50 54V32M50 54l14 8" ' + I + '/><circle cx="50" cy="54" r="3.4" fill="#514168"/>',
    leaf: S + '<path d="M16 88q-6-54 34-72q34-10 40-6q2 34-18 58q-22 26-56 20z" fill="#A7E8C6" ' + I + '/><path d="M16 88q30-30 62-64M40 64l-4-16M54 50l12 2" fill="none" stroke="#6CC46A" stroke-width="4" stroke-linecap="round"/>',
    stone: S + '<path d="M10 84q-4-22 12-34q10-14 30-14q24 0 34 20q8 16 2 28q-2 6-10 6H18q-6 0-8-6z" fill="#C7C1DA" ' + I + '/>' +
      '<path d="M54 58q10 2 14 10M30 74q6 6 14 6" fill="none" stroke="#A59DBF" stroke-width="3.4" stroke-linecap="round"/>' +
      '<circle cx="70" cy="80" r="3" fill="#A59DBF"/><circle cx="24" cy="66" r="2.2" fill="#A59DBF"/>' +
      '<path d="M26 54q8-10 20-10" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/><path d="M52 84q12 2 22-4" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity=".5"/>',
    flower: S + '<path d="M50 56v38" stroke="#6CC46A" stroke-width="5" stroke-linecap="round"/><path d="M50 80q14-14 24-6q-10 12-24 6z" fill="#A7E8C6" ' + I + '/>' +
      [[50, 22], [68, 34], [62, 54], [38, 54], [32, 34]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="12" fill="#F8B9D5" ' + I + '/>'; }).join('') + '<circle cx="50" cy="40" r="10" fill="#FFE58F" ' + I + '/>',
    shell: S + '<path d="M50 92L14 52q4-36 36-40q32 4 36 40z" fill="#FFD0A8" ' + I + '/><path d="M50 92L30 26M50 92V14M50 92l20-66M50 92L18 46M50 92l32-46" fill="none" stroke="#F2A06B" stroke-width="3"/>' +
      '<path d="M40 92h20l-6-8h-8z" fill="#FFD0A8" ' + I + '/>',
    crown: S + '<path d="M14 88V36l20 20 16-34 16 34 20-20v52z" fill="#FFE58F" ' + I + '/><path d="M14 76h72" ' + I + '/>' +
      '<circle cx="50" cy="62" r="6" fill="#FF8CB8" stroke="#514168" stroke-width="2.6"/><circle cx="30" cy="66" r="4" fill="#7FB7EE" stroke="#514168" stroke-width="2.4"/><circle cx="70" cy="66" r="4" fill="#A7E8C6" stroke="#514168" stroke-width="2.4"/>',
    button: S + '<circle cx="50" cy="58" r="34" fill="#DCC6F5" ' + I + '/><circle cx="50" cy="58" r="24" fill="none" stroke="#B9A3E0" stroke-width="3"/>' +
      '<circle cx="42" cy="50" r="4.4" fill="#514168"/><circle cx="58" cy="50" r="4.4" fill="#514168"/><circle cx="42" cy="66" r="4.4" fill="#514168"/><circle cx="58" cy="66" r="4.4" fill="#514168"/>',
    marker: S + '<rect x="40" y="10" width="20" height="26" rx="5" fill="#7FB7EE" ' + I + '/><rect x="38" y="34" width="24" height="60" rx="6" fill="#FFFFFF" ' + I + '/>' +
      '<rect x="38" y="52" width="24" height="18" fill="#A9D9FA" stroke="#514168" stroke-width="3"/>',
    bow: S + '<path d="M50 54L14 30v48zM50 54l36-24v48z" fill="#FF8CB8" ' + I + '/><path d="M50 54l-12 38M50 54l12 38" ' + I + '/><circle cx="50" cy="54" r="9" fill="#F8B9D5" ' + I + '/>',
    // ---- Craft & STEM essentials ----
    tape: S +
      '<path d="M58 66h28l-4 14H56z" fill="#FFF3D6" ' + I + '/>' +
      '<circle cx="46" cy="56" r="32" fill="#FFE58F" ' + I + '/>' +
      '<circle cx="46" cy="56" r="14" fill="#D9A066" ' + I + '/>' +
      '<circle cx="46" cy="56" r="8" fill="#FFFFFF" stroke="#514168" stroke-width="3"/>' +
      '<path d="M26 38q10-12 24-12" fill="none" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round" opacity=".85"/>',
    glue: S +
      '<path d="M43 10h14l4 18H39z" fill="#FF9F45" ' + I + '/>' +
      '<rect x="36" y="28" width="28" height="10" rx="3" fill="#FF9F45" ' + I + '/>' +
      '<path d="M28 38h44q6 0 6 8v38q0 8-8 8H30q-8 0-8-8V46q0-8 6-8z" fill="#FFFFFF" ' + I + '/>' +
      '<rect x="28" y="54" width="44" height="24" rx="4" fill="#A9D9FA" stroke="#514168" stroke-width="3"/>' +
      '<path d="M36 62h28M36 70h18" stroke="#FFFFFF" stroke-width="3.6" stroke-linecap="round"/>',
    gluestick: S +
      '<rect x="34" y="10" width="32" height="18" rx="6" fill="#FF8CB8" ' + I + '/>' +
      '<rect x="32" y="28" width="36" height="50" rx="5" fill="#DCC6F5" ' + I + '/>' +
      '<rect x="34" y="78" width="32" height="14" rx="4" fill="#FF8CB8" ' + I + '/>' +
      '<rect x="36" y="42" width="28" height="22" rx="4" fill="#FFFFFF" stroke="#514168" stroke-width="2.6"/>' +
      '<path d="M40 50h20" stroke="#FFE58F" stroke-width="4" stroke-linecap="round"/>',
    straw: S +
      '<path d="M36 92V30q0-14 14-14h26" fill="none" stroke="#514168" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M36 92V30q0-14 14-14h26" fill="none" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M36 82V42M46 16h22" fill="none" stroke="#FF8CB8" stroke-width="8" stroke-dasharray="9 9" stroke-linecap="butt"/>',
    rubberband: S +
      '<ellipse cx="50" cy="60" rx="34" ry="20" fill="none" stroke="#514168" stroke-width="14"/>' +
      '<ellipse cx="50" cy="60" rx="34" ry="20" fill="none" stroke="#FF9F9F" stroke-width="7"/>' +
      '<ellipse cx="50" cy="48" rx="28" ry="15" fill="none" stroke="#514168" stroke-width="12" transform="rotate(-12 50 48)"/>' +
      '<ellipse cx="50" cy="48" rx="28" ry="15" fill="none" stroke="#FFE58F" stroke-width="6" transform="rotate(-12 50 48)"/>',
    popsicle: S +
      '<rect x="20" y="18" width="18" height="72" rx="9" fill="#F2D2A9" transform="rotate(-16 29 54)" ' + I + '/>' +
      '<rect x="60" y="18" width="18" height="72" rx="9" fill="#D9A066" transform="rotate(14 69 54)" ' + I + '/>' +
      '<rect x="41" y="14" width="18" height="78" rx="9" fill="#F6DCB6" ' + I + '/>' +
      '<path d="M47 26v48" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round" opacity=".6"/>',
    pipecleaner: S +
      '<path d="M16 78c6-18 18-18 22 0s16 18 22 0s18-18 24-4" fill="none" stroke="#514168" stroke-width="13" stroke-linecap="round"/>' +
      '<path d="M16 78c6-18 18-18 22 0s16 18 22 0s18-18 24-4" fill="none" stroke="#FF8CB8" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M18 46c8-20 20 8 28-14s18 6 34-12" fill="none" stroke="#514168" stroke-width="13" stroke-linecap="round"/>' +
      '<path d="M18 46c8-20 20 8 28-14s18 6 34-12" fill="none" stroke="#A7E8C6" stroke-width="7" stroke-linecap="round"/>',
    foil: S +
      '<path d="M12 62l16-32h56l-10 34z" fill="#D8E0F0" ' + I + '/>' +
      '<rect x="12" y="60" width="64" height="28" rx="6" fill="#A9D9FA" ' + I + '/>' +
      '<path d="M36 40l14-4M48 50l16-5" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round"/>' +
      '<path d="M78 22l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#FFE58F" stroke="#514168" stroke-width="2" stroke-linejoin="round"/>',
    string: S +
      '<ellipse cx="50" cy="30" rx="26" ry="9" fill="#D9A066" ' + I + '/>' +
      '<rect x="28" y="30" width="44" height="54" rx="4" fill="#FFF3D6" ' + I + '/>' +
      '<path d="M28 42h44M28 52h44M28 62h44M28 72h44" stroke="#E8B87A" stroke-width="3.6"/>' +
      '<ellipse cx="50" cy="84" rx="26" ry="9" fill="#D9A066" ' + I + '/>' +
      '<path d="M72 68q16 6 12 22" fill="none" stroke="#514168" stroke-width="3.4" stroke-linecap="round"/>',
    cardboard: S +
      '<path d="M12 46l38-18 38 18-38 18z" fill="#E8B87A" ' + I + '/>' +
      '<path d="M12 46v14l38 18 38-18V46l-38 18z" fill="#C99259" ' + I + '/>' +
      '<path d="M18 54l32 15 32-15" fill="none" stroke="#514168" stroke-width="2.2" stroke-dasharray="3 3" opacity=".45"/>' +
      '<path d="M12 64l38 18 38-18v12l-38 18-38-18z" fill="#D9A066" ' + I + '/>',
    papertowel: S +
      '<path d="M28 16v68q0 9 20 9t20-9V16z" fill="#FFFFFF" ' + I + '/>' +
      '<path d="M68 42l16 4q4 2 4 8v28q0 6-6 6H62q-6 0-6-5V54z" fill="#F6F2FC" ' + I + '/>' +
      '<path d="M60 66h24" stroke="#C7C1DA" stroke-width="2.6" stroke-dasharray="4 4" stroke-linecap="round"/>' +
      '<ellipse cx="48" cy="16" rx="20" ry="7.5" fill="#FFFFFF" ' + I + '/>' +
      '<ellipse cx="48" cy="16" rx="8" ry="3.2" fill="#D9A066" stroke="#514168" stroke-width="2.6"/>' +
      '<path d="M36 30v48" stroke="#ECE7F5" stroke-width="4" stroke-linecap="round"/>',
    bottlecap: S +
      '<ellipse cx="50" cy="64" rx="34" ry="18" fill="#7FB7EE" ' + I + '/>' +
      '<path d="M16 50v14q0 18 34 18t34-18V50z" fill="#7FB7EE" ' + I + '/>' +
      '<path d="M28 60v16M39 64v17M50 66v16M61 64v17M72 60v16" stroke="#514168" stroke-width="2.8" stroke-linecap="round" opacity=".35"/>' +
      '<ellipse cx="50" cy="50" rx="34" ry="16" fill="#A9D9FA" ' + I + '/>' +
      '<path d="M26 44q10-8 24-8" fill="none" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round" opacity=".85"/>',
    pompom: S +
      '<circle cx="34" cy="62" r="22" fill="#F8B9D5" ' + I + '/>' +
      '<circle cx="68" cy="62" r="20" fill="#A7E8C6" ' + I + '/>' +
      '<circle cx="50" cy="40" r="22" fill="#FFE58F" ' + I + '/>' +
      '<path d="M40 30l4-4M58 28l4 4M48 48h4M24 58h4M72 56l4 4" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity=".8"/>',
    cottonball: S +
      '<path d="M22 84q-12-2-12-16q0-14 14-14q6-20 26-20q20 0 26 18q14 2 14 16q0 16-14 16z" fill="#FFFFFF" ' + I + '/>' +
      '<path d="M26 62q6-12 18-12M56 54q8 0 12 8" fill="none" stroke="#DCC6F5" stroke-width="3.6" stroke-linecap="round" opacity=".7"/>',
    notebook: S +
      '<rect x="20" y="12" width="64" height="80" rx="8" fill="#A9D9FA" ' + I + '/>' +
      '<rect x="28" y="22" width="48" height="22" rx="4" fill="#FFFFFF" stroke="#514168" stroke-width="2.8"/>' +
      '<path d="M34 30h36M34 37h24" stroke="#C7C1DA" stroke-width="3" stroke-linecap="round"/>' +
      [26, 40, 54, 68, 82].map(function (y) { return '<path d="M12 ' + y + 'h12" stroke="#514168" stroke-width="4" stroke-linecap="round"/>'; }).join(''),
    pencil: S +
      '<path d="M22 78l44-44 14 14-44 44-18 4z" fill="#FFE58F" ' + I + '/>' +
      '<path d="M62 38l10-10q6-6 12 0l2 2q6 6 0 12L76 52z" fill="#FF8CB8" ' + I + '/>' +
      '<path d="M56 32l14 14" stroke="#C7C1DA" stroke-width="8" stroke-linecap="round"/>' +
      '<path d="M56 32l14 14" stroke="#514168" stroke-width="3"/>' +
      '<path d="M22 78l14 14-18 4z" fill="#F2D2A9" ' + I + '/>' +
      '<path d="M18 96l4-10 6 6z" fill="#514168"/>',
    ruler: S +
      '<rect x="10" y="38" width="80" height="30" rx="5" fill="#FFE58F" transform="rotate(-16 50 53)" ' + I + '/>' +
      '<g transform="rotate(-16 50 53)" stroke="#514168" stroke-width="3" stroke-linecap="round">' +
      '<path d="M22 38v10M33 38v7M44 38v10M55 38v7M66 38v10M77 38v7"/></g>',
    eraser: S +
      '<path d="M16 66l38-38q6-6 14 0l16 16q6 6 0 14L46 96q-6 6-14 0L16 80q-6-6 0-14z" fill="#F8B9D5" ' + I + '/>' +
      '<path d="M40 42l28 28-22 22q-6 6-14 0L16 76q-6-6 0-14z" fill="#A9D9FA" ' + I + '/>' +
      '<path d="M26 60l14-14" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity=".8"/>',
    newspaper: S +
      '<rect x="14" y="18" width="72" height="72" rx="6" fill="#FFFFFF" ' + I + '/>' +
      '<rect x="24" y="28" width="52" height="12" rx="2" fill="#C7C1DA"/>' +
      '<rect x="24" y="48" width="24" height="22" rx="2" fill="#A9D9FA" stroke="#514168" stroke-width="2.4"/>' +
      '<path d="M54 50h22M54 58h22M54 66h16M24 78h52" stroke="#9B93B5" stroke-width="3.6" stroke-linecap="round"/>',
    envelope: S +
      '<rect x="10" y="30" width="80" height="56" rx="8" fill="#FFF9EF" ' + I + '/>' +
      '<path d="M12 34l38 30 38-30" fill="none" ' + I + '/>' +
      '<path d="M50 56c-3-4-9-1-5 5l5 5 5-5c4-6-2-9-5-5z" fill="#FF8CB8" stroke="#514168" stroke-width="2.4"/>',
    // ---- Kitchen & everyday home objects ----
    yogurtcup: S +
      '<path d="M22 36h56l-8 54H30z" fill="#FFFFFF" ' + I + '/>' +
      '<path d="M24 54h52l-3 22H27z" fill="#F8B9D5" stroke="#514168" stroke-width="3"/>' +
      '<ellipse cx="50" cy="36" rx="28" ry="9" fill="#FF8CB8" ' + I + '/>' +
      '<circle cx="50" cy="65" r="5.5" fill="#FF8CB8"/><path d="M36 44l3 38" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity=".7"/>',
    tray: S +
      '<path d="M8 66q0-14 14-14h56q14 0 14 14v12q0 10-10 10H18q-10 0-10-10z" fill="#DCC6F5" ' + I + '/>' +
      '<rect x="16" y="60" width="68" height="20" rx="6" fill="#F4EEFC" stroke="#514168" stroke-width="3"/>' +
      '<path d="M4 64h6M90 64h6" stroke="#514168" stroke-width="5" stroke-linecap="round"/>',
    coaster: S +
      '<ellipse cx="50" cy="66" rx="40" ry="18" fill="#D9A066" ' + I + '/>' +
      '<ellipse cx="50" cy="58" rx="40" ry="18" fill="#E8B87A" ' + I + '/>' +
      '<ellipse cx="50" cy="58" rx="28" ry="12" fill="none" stroke="#B87A3A" stroke-width="3" stroke-dasharray="5 4"/>',
    pitcher: S +
      '<path d="M68 42h10q14 0 14 16t-14 16H68" fill="none" stroke="#514168" stroke-width="10" stroke-linecap="round"/>' +
      '<path d="M68 42h10q14 0 14 16t-14 16H68" fill="none" stroke="#A9D9FA" stroke-width="4.5" stroke-linecap="round"/>' +
      '<path d="M22 24l-10 4 12 10v44q0 10 10 10h26q10 0 10-10V32l-4-8z" fill="#D7EEFC" ' + I + '/>' +
      '<path d="M24 54h46v28q0 10-10 10H34q-10 0-10-10z" fill="#A9D9FA" stroke="#514168" stroke-width="3"/>' +
      '<path d="M32 38v36" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round" opacity=".8"/>',
    napkin: S +
      '<path d="M16 74l34-44 34 44q2 10-10 12H26q-12-2-10-12z" fill="#F8B9D5" ' + I + '/>' +
      '<path d="M50 30v56" stroke="#FF8CB8" stroke-width="3.6" stroke-dasharray="5 5"/>' +
      '<path d="M24 78h52" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity=".8"/>',
    spatula: S +
      '<rect x="44" y="48" width="12" height="44" rx="6" fill="#D9A066" ' + I + '/>' +
      '<path d="M28 16h44q4 0 4 8v18q0 10-10 10H34q-10 0-10-10V24q0-8 4-8z" fill="#A7E8C6" ' + I + '/>' +
      '<path d="M38 24v16M50 24v16M62 24v16" stroke="#514168" stroke-width="3.4" stroke-linecap="round"/>',
    whisk: S +
      '<rect x="44" y="60" width="12" height="32" rx="6" fill="#FF8CB8" ' + I + '/>' +
      '<ellipse cx="50" cy="34" rx="18" ry="26" fill="none" stroke="#514168" stroke-width="4"/>' +
      '<ellipse cx="50" cy="34" rx="10" ry="26" fill="none" stroke="#514168" stroke-width="3.4"/>' +
      '<path d="M50 8v52" stroke="#514168" stroke-width="3.4"/>',
    funnel: S +
      '<path d="M12 22h76L58 64v24H42V64z" fill="#FFE58F" ' + I + '/>' +
      '<ellipse cx="50" cy="22" rx="38" ry="9" fill="#FFF3D6" ' + I + '/>' +
      '<path d="M26 32l16 24" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round" opacity=".8"/>',
    coin: S +
      '<circle cx="50" cy="54" r="34" fill="#FFD84D" ' + I + '/>' +
      '<circle cx="50" cy="54" r="26" fill="#FFE58F" stroke="#F2B640" stroke-width="3.4"/>' +
      '<path d="M50 38l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1z" fill="#F2B640" stroke="#514168" stroke-width="2" stroke-linejoin="round"/>',
    key: S +
      '<circle cx="32" cy="48" r="20" fill="#FFE58F" ' + I + '/>' +
      '<circle cx="32" cy="48" r="7" fill="#FFF9EF" stroke="#514168" stroke-width="3.4"/>' +
      '<path d="M52 44h36v10h-8v12h-10V54h-6v8h-8v-8h-4z" fill="#FFE58F" ' + I + '/>',
    sunglasses: S +
      '<path d="M10 46h80" stroke="#514168" stroke-width="5" stroke-linecap="round"/>' +
      '<rect x="10" y="42" width="34" height="28" rx="12" fill="#514168" ' + I + '/>' +
      '<rect x="56" y="42" width="34" height="28" rx="12" fill="#514168" ' + I + '/>' +
      '<path d="M18 50l8 12M64 50l8 12" stroke="#A9D9FA" stroke-width="4" stroke-linecap="round"/>',
    glasses: S +
      '<circle cx="30" cy="56" r="20" fill="#D7EEFC" opacity=".75" ' + I + '/>' +
      '<circle cx="70" cy="56" r="20" fill="#D7EEFC" opacity=".75" ' + I + '/>' +
      '<path d="M50 56q0-4 0 0" stroke="#514168" stroke-width="5"/>' +
      '<path d="M10 52L22 30M90 52L78 30" fill="none" stroke="#514168" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M22 46q4-5 10-5M62 46q4-5 10-5" fill="none" stroke="#FFFFFF" stroke-width="3.6" stroke-linecap="round"/>',
    flashlight: S +
      '<path d="M56 30l24-12 12 24-24 12z" fill="#FFE58F" ' + I + '/>' +
      '<path d="M14 68l42-38 14 14-38 42q-6 6-14 0l-4-4q-6-6 0-14z" fill="#A9D9FA" ' + I + '/>' +
      '<circle cx="44" cy="58" r="5" fill="#FF9F9F" stroke="#514168" stroke-width="2.6"/>',
    // ---- Bedroom, clothes & home items ----
    blanket: S +
      '<rect x="12" y="54" width="76" height="34" rx="10" fill="#DCC6F5" ' + I + '/>' +
      '<rect x="14" y="34" width="72" height="30" rx="10" fill="#F8B9D5" ' + I + '/>' +
      '<path d="M28 34v30M50 34v30M72 34v30M18 70h64" stroke="#FFFFFF" stroke-width="4" stroke-dasharray="6 6" opacity=".8"/>',
    scarf: S +
      '<path d="M20 34h52q12 0 12 12t-12 12H20q-10 0-10-12t10-12z" fill="#FF9F9F" ' + I + '/>' +
      '<path d="M58 54h18v32H58z" fill="#FF9F9F" ' + I + '/>' +
      '<path d="M32 34v24M48 34v24M58 68h18M62 86v6M68 86v6M74 86v6" stroke="#FFE58F" stroke-width="4" stroke-linecap="round"/>',
    slipper: S +
      '<ellipse cx="50" cy="74" rx="40" ry="18" fill="#F8B9D5" ' + I + '/>' +
      '<path d="M12 72q4-28 32-28t34 26z" fill="#FFFFFF" ' + I + '/>' +
      '<circle cx="40" cy="56" r="3" fill="#514168"/><circle cx="52" cy="56" r="3" fill="#514168"/>' +
      '<path d="M34 44l-6-16q6 0 10 12M54 44l6-16q-6 0-10 12" fill="#FFFFFF" ' + I + '/>',
    cap: S +
      '<path d="M14 68c0-28 16-42 36-42s34 14 34 42z" fill="#A9D9FA" ' + I + '/>' +
      '<path d="M12 68h80q6 0 4 8q-6 6-42 6H18q-10 0-6-14z" fill="#7FB7EE" ' + I + '/>' +
      '<circle cx="48" cy="24" r="5" fill="#FFE58F" ' + I + '/>',
    bag: S +
      '<path d="M34 42q0-24 16-24t16 24" fill="none" ' + I + '/>' +
      '<path d="M18 42h64l6 48H12z" fill="#A7E8C6" ' + I + '/>' +
      '<path d="M34 64c-4-5-11-1-7 5l7 7 7-7c4-6-3-10-7-5z" fill="#FF8CB8" stroke="#514168" stroke-width="2.4" transform="translate(16 0)"/>',
    hanger: S +
      '<path d="M50 34v-8q0-12 10-12t8 10" fill="none" ' + I + '/>' +
      '<path d="M50 34L12 66q-6 6 2 10h72q8-4 2-10z" fill="none" stroke="#514168" stroke-width="10" stroke-linejoin="round"/>' +
      '<path d="M50 34L12 66q-6 6 2 10h72q8-4 2-10z" fill="none" stroke="#DCC6F5" stroke-width="4.5" stroke-linejoin="round"/>',
    soap: S +
      '<rect x="14" y="48" width="72" height="40" rx="14" fill="#F8B9D5" ' + I + '/>' +
      '<rect x="26" y="58" width="48" height="20" rx="8" fill="#FFE0EE" stroke="#FF8CB8" stroke-width="2.6"/>' +
      '<circle cx="72" cy="30" r="10" fill="#D7EEFC" stroke="#514168" stroke-width="3"/>' +
      '<circle cx="52" cy="20" r="7" fill="#D7EEFC" stroke="#514168" stroke-width="2.6"/>' +
      '<circle cx="30" cy="34" r="5" fill="#D7EEFC" stroke="#514168" stroke-width="2.4"/>',
    remote: S +
      '<rect x="30" y="10" width="40" height="82" rx="12" fill="#6F6A86" ' + I + '/>' +
      '<circle cx="44" cy="26" r="5" fill="#FF9F9F"/><circle cx="56" cy="26" r="5" fill="#FFE58F"/>' +
      '<circle cx="50" cy="48" r="11" fill="#A9D9FA" stroke="#514168" stroke-width="2.6"/>' +
      '<circle cx="42" cy="70" r="4" fill="#FFFFFF"/><circle cx="58" cy="70" r="4" fill="#FFFFFF"/>' +
      '<circle cx="42" cy="80" r="4" fill="#FFFFFF"/><circle cx="58" cy="80" r="4" fill="#FFFFFF"/>',
    // ---- Classic toys & playroom items ----
    airplane: S +
      '<path d="M40 50L18 22h14l26 28z" fill="#A9D9FA" ' + I + '/>' +
      '<path d="M12 52h58q18 0 18 10t-18 10H12z" fill="#FFFFFF" ' + I + '/>' +
      '<path d="M12 52l-6-18h14l10 18z" fill="#FF9F9F" ' + I + '/>' +
      '<circle cx="36" cy="61" r="4" fill="#A9D9FA" stroke="#514168" stroke-width="2.2"/>' +
      '<circle cx="50" cy="61" r="4" fill="#A9D9FA" stroke="#514168" stroke-width="2.2"/>' +
      '<path d="M38 68L22 86h16l18-18z" fill="#7FB7EE" ' + I + '/>',
    boat: S +
      '<path d="M50 14v48" stroke="#514168" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M50 16l30 38H50z" fill="#FFFFFF" ' + I + '/>' +
      '<path d="M46 22L22 54h24z" fill="#A9D9FA" ' + I + '/>' +
      '<path d="M10 62h80l-12 24H22z" fill="#FF9F9F" ' + I + '/>' +
      '<path d="M14 74h72" stroke="#FFE58F" stroke-width="4.5"/>',
    rocket: S +
      '<path d="M36 62L22 84h14zM64 62l14 22H64z" fill="#FF9F9F" ' + I + '/>' +
      '<path d="M42 84q8 16 16 0z" fill="#FFE58F" stroke="#514168" stroke-width="3"/>' +
      '<path d="M36 80V44q0-24 14-34q14 10 14 34v36z" fill="#FFFFFF" ' + I + '/>' +
      '<path d="M38 30h24Q60 18 50 10Q40 18 38 30z" fill="#FF9F9F" ' + I + '/>' +
      '<circle cx="50" cy="48" r="9" fill="#A9D9FA" ' + I + '/>',
    truck: S +
      '<rect x="10" y="34" width="50" height="38" rx="6" fill="#FFE58F" ' + I + '/>' +
      '<path d="M60 44h18l10 14v14H60z" fill="#FF9F9F" ' + I + '/>' +
      '<path d="M64 48h11l6 9H64z" fill="#D7EEFC" stroke="#514168" stroke-width="2.6"/>' +
      '<circle cx="28" cy="76" r="11" fill="#6F6A86" ' + I + '/><circle cx="72" cy="76" r="11" fill="#6F6A86" ' + I + '/>' +
      '<circle cx="28" cy="76" r="4" fill="#FFFFFF"/><circle cx="72" cy="76" r="4" fill="#FFFFFF"/>',
    drum: S +
      '<path d="M18 42v36q0 12 32 12t32-12V42z" fill="#FF9F9F" ' + I + '/>' +
      '<path d="M18 54l16 26 16-24 16 24 16-26" fill="none" stroke="#FFE58F" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<ellipse cx="50" cy="42" rx="32" ry="11" fill="#FFF9EF" ' + I + '/>' +
      '<path d="M22 14l26 24M78 14L52 38" stroke="#D9A066" stroke-width="5" stroke-linecap="round"/>',
    kite: S +
      '<path d="M50 8l32 34-32 38L18 42z" fill="#A9D9FA" ' + I + '/>' +
      '<path d="M50 8l32 34H50z" fill="#FFE58F" stroke="#514168" stroke-width="3"/>' +
      '<path d="M50 8v72M18 42h64" stroke="#514168" stroke-width="3"/>' +
      '<path d="M50 80q14 8 2 14" fill="none" stroke="#514168" stroke-width="3" stroke-linecap="round"/>',
    yoyo: S +
      '<path d="M50 10q26 8 10 26" fill="none" stroke="#514168" stroke-width="3.6" stroke-linecap="round"/>' +
      '<circle cx="50" cy="60" r="30" fill="#FF8CB8" ' + I + '/>' +
      '<circle cx="50" cy="60" r="18" fill="#FFE58F" stroke="#514168" stroke-width="3"/>' +
      '<circle cx="50" cy="60" r="7" fill="#FFFFFF" stroke="#514168" stroke-width="2.6"/>',
    domino: S +
      '<rect x="28" y="10" width="44" height="82" rx="8" fill="#FFFFFF" ' + I + '/>' +
      '<path d="M28 51h44" stroke="#514168" stroke-width="3.6"/>' +
      '<circle cx="42" cy="24" r="4.4" fill="#514168"/><circle cx="58" cy="38" r="4.4" fill="#514168"/>' +
      '<circle cx="42" cy="64" r="4.4" fill="#514168"/><circle cx="50" cy="72" r="4.4" fill="#514168"/><circle cx="58" cy="80" r="4.4" fill="#514168"/>',
    feather: S +
      '<path d="M18 88q4-42 36-62q20-12 30-10q-2 26-26 48q-20 18-40 24z" fill="#A9D9FA" ' + I + '/>' +
      '<path d="M14 92L74 26" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M44 50l-4-16M58 40l14 4" stroke="#514168" stroke-width="2.6" stroke-linecap="round" opacity=".4"/>',
    clothespin: S +
      '<path d="M24 22h52q6 0 6 8v6q0 6-6 6H24q-6 0-6-6v-6q0-8 6-8z" fill="#E8B87A" ' + I + '/>' +
      '<path d="M20 56h60l-6 26q-2 6-8 6H34q-6 0-8-6z" fill="#D9A066" ' + I + '/>' +
      '<circle cx="50" cy="48" r="10" fill="#C7C1DA" ' + I + '/>',
    cone: S +
      '<ellipse cx="50" cy="84" rx="40" ry="10" fill="#FF9F45" ' + I + '/>' +
      '<path d="M20 82L44 16q6-10 12 0l24 66z" fill="#FFB35C" ' + I + '/>' +
      '<path d="M32 52h36l6 14H26z" fill="#FFFFFF" stroke="#514168" stroke-width="3"/>',
    beanbag: S +
      '<path d="M18 42q0-14 14-14h36q14 0 14 14v32q0 14-14 14H32q-14 0-14-14z" fill="#A7E8C6" ' + I + '/>' +
      '<path d="M26 38h48v40H26z" fill="none" stroke="#FFFFFF" stroke-width="3.6" stroke-dasharray="6 5" rx="8"/>' +
      '<circle cx="50" cy="58" r="8" fill="#FFE58F" stroke="#514168" stroke-width="2.8"/>',
    cd: S +
      '<circle cx="50" cy="54" r="38" fill="#D7EEFC" ' + I + '/>' +
      '<path d="M50 54L24 28a38 38 0 0 1 26-12z" fill="#F8B9D5" opacity=".75"/>' +
      '<path d="M50 54l26 26a38 38 0 0 1-26 12z" fill="#A7E8C6" opacity=".75"/>' +
      '<path d="M50 54l32-16a38 38 0 0 1-6 36z" fill="#FFE58F" opacity=".6"/>' +
      '<circle cx="50" cy="54" r="12" fill="#FFFFFF" stroke="#514168" stroke-width="3.4"/>' +
      '<circle cx="50" cy="54" r="38" fill="none" ' + I + '/>',
    ring: S +
      '<path d="M44 12h12v72H44z" fill="#D9A066" ' + I + '/>' +
      '<rect x="14" y="70" width="72" height="18" rx="9" fill="#FF9F9F" ' + I + '/>' +
      '<rect x="20" y="54" width="60" height="16" rx="8" fill="#FFE58F" ' + I + '/>' +
      '<rect x="26" y="38" width="48" height="16" rx="8" fill="#A7E8C6" ' + I + '/>' +
      '<rect x="32" y="24" width="36" height="14" rx="7" fill="#A9D9FA" ' + I + '/>',
    // ---- Active play & sports toys ----
    skateboard: S +
      '<circle cx="28" cy="76" r="10" fill="#FFE58F" ' + I + '/><circle cx="72" cy="76" r="10" fill="#FFE58F" ' + I + '/>' +
      '<circle cx="28" cy="76" r="3.5" fill="#514168"/><circle cx="72" cy="76" r="3.5" fill="#514168"/>' +
      '<path d="M8 52q4 14 20 14h44q16 0 20-14" fill="none" stroke="#514168" stroke-width="14" stroke-linecap="round"/>' +
      '<path d="M8 52q4 14 20 14h44q16 0 20-14" fill="none" stroke="#A9D9FA" stroke-width="7.5" stroke-linecap="round"/>' +
      '<path d="M36 66h28" stroke="#FF8CB8" stroke-width="7" stroke-linecap="round"/>',
    scooter: S +
      '<path d="M72 80V22H58" fill="none" stroke="#514168" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M72 80V22H58" fill="none" stroke="#FF8CB8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M22 80h54" stroke="#514168" stroke-width="11" stroke-linecap="round"/>' +
      '<path d="M22 80h54" stroke="#A7E8C6" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="22" cy="82" r="10" fill="#FFE58F" ' + I + '/><circle cx="72" cy="82" r="10" fill="#FFE58F" ' + I + '/>',
    bike: S +
      '<circle cx="24" cy="72" r="18" fill="#FFFFFF" ' + I + '/><circle cx="76" cy="72" r="18" fill="#FFFFFF" ' + I + '/>' +
      '<circle cx="24" cy="72" r="6" fill="#C7C1DA"/><circle cx="76" cy="72" r="6" fill="#C7C1DA"/>' +
      '<path d="M24 72l18-26h26l8 26M42 46l10 26M24 72h28" fill="none" stroke="#FF8CB8" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M34 40h18M68 46l4-16h12" fill="none" stroke="#514168" stroke-width="5" stroke-linecap="round"/>',
    soccerball: S +
      '<circle cx="50" cy="54" r="36" fill="#FFFFFF" ' + I + '/>' +
      '<polygon points="50,38 64,48 59,64 41,64 36,48" fill="#514168"/>' +
      '<path d="M50 38V19M64 48l17-6M59 64l12 15M41 64L29 79M36 48l-17-6" stroke="#514168" stroke-width="3.6" stroke-linecap="round"/>' +
      '<path d="M28 32q8-10 18-12" fill="none" stroke="#C7C1DA" stroke-width="4" stroke-linecap="round"/>',
    basketball: S +
      '<circle cx="50" cy="54" r="36" fill="#FFB35C" ' + I + '/>' +
      '<path d="M14 54h72M50 18v72M24 28q26 24 0 52M76 28q-26 24 0 52" fill="none" stroke="#514168" stroke-width="3.4"/>' +
      '<path d="M28 32q8-10 18-12" fill="none" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round" opacity=".7"/>',
    football: S +
      '<ellipse cx="50" cy="56" rx="40" ry="25" fill="#D9A066" transform="rotate(-18 50 56)" ' + I + '/>' +
      '<path d="M36 60l28-9M41 53l4 10M49 50l4 10M57 48l4 10" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M22 46q12-12 28-14" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity=".6"/>',
    tennisball: S +
      '<circle cx="50" cy="54" r="35" fill="#D6F57F" ' + I + '/>' +
      '<path d="M26 28q18 26 0 52M74 28q-18 26 0 52" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="50" cy="54" r="35" fill="none" ' + I + '/>',
    racket: S +
      '<path d="M24 88l22-26" stroke="#514168" stroke-width="11" stroke-linecap="round"/>' +
      '<path d="M24 88l22-26" stroke="#FFE58F" stroke-width="5" stroke-linecap="round"/>' +
      '<ellipse cx="62" cy="40" rx="24" ry="28" fill="#D7EEFC" transform="rotate(38 62 40)" ' + I + '/>' +
      '<path d="M46 28l30 24M56 18l24 20M44 46l24-26M54 56l24-26" stroke="#514168" stroke-width="2" opacity=".45"/>',
    jumprope: S +
      '<path d="M24 44c-10 28 8 46 26 46s36-18 26-46" fill="none" stroke="#514168" stroke-width="10" stroke-linecap="round"/>' +
      '<path d="M24 44c-10 28 8 46 26 46s36-18 26-46" fill="none" stroke="#A9D9FA" stroke-width="4.5" stroke-linecap="round"/>' +
      '<rect x="18" y="14" width="12" height="32" rx="6" fill="#FF8CB8" ' + I + '/>' +
      '<rect x="70" y="14" width="12" height="32" rx="6" fill="#FF8CB8" ' + I + '/>',
    bowlingpin: S +
      '<path d="M42 18q0-10 8-10t8 10q0 10-4 14l8 20q10 22-4 38H42q-14-16-4-38l8-20q-4-4-4-14z" fill="#FFFFFF" ' + I + '/>' +
      '<path d="M42 32h16M40 40h20" stroke="#FF8CB8" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M42 62q-2 10 4 18" fill="none" stroke="#D7EEFC" stroke-width="4" stroke-linecap="round"/>',
    shovel: S +
      '<rect x="44" y="28" width="12" height="36" rx="5" fill="#A9D9FA" ' + I + '/>' +
      '<rect x="36" y="12" width="28" height="16" rx="8" fill="none" stroke="#514168" stroke-width="6"/>' +
      '<path d="M30 58h40l-4 26q-2 10-16 10t-16-10z" fill="#FF9F9F" ' + I + '/>',
    wateringcan: S +
      '<path d="M22 48L10 34l8-6 14 14" fill="#A7E8C6" ' + I + '/>' +
      '<path d="M40 38q0-18 16-18t16 18" fill="none" stroke="#514168" stroke-width="6"/>' +
      '<rect x="32" y="38" width="44" height="48" rx="10" fill="#A7E8C6" ' + I + '/>' +
      '<circle cx="14" cy="28" r="7" fill="#FFE58F" stroke="#514168" stroke-width="2.6"/>',
    // ---- Imaginative, plush, music & pretend toys ----
    unicorn: S +
      '<path d="M46 25l8-18l5 20z" fill="#FFE58F" stroke="#514168" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<path d="M49 20l6-3M48 24l7-2" stroke="#F4B942" stroke-width="1.6" stroke-linecap="round"/>' +
      '<path d="M38 26c-4-9-11-6-9 2c2 5 7 5 9 4z" fill="#FFFFFF" stroke="#514168" stroke-width="2.2"/>' +
      '<path d="M32 30c-9 6-11 20-3 30c-2-10 3-17 10-20z" fill="#FF8CC2" stroke="#514168" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<path d="M29 44c-6 7-5 17 2 22c-1-8 3-14 8-17z" fill="#A9D9FA" stroke="#514168" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M28 56c-10-4-10-18-1-28c10-11 27-11 35 1c11 4 16 14 13 24c-2 7-9 11-16 10v22c0 4-4 6-8 6h-1c-4 0-7-2-7-6v-6h-6v6c0 4-3 6-7 6h-1c-4 0-8-2-8-6V68c-2-4-2-8 1-12z" fill="#FFFFFF" stroke="#514168" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<path d="M51 39c1 4 4 5 7 4" fill="none" stroke="#514168" stroke-width="2.2" stroke-linecap="round"/>' +
      '<circle cx="53.5" cy="36.5" r="2.2" fill="#514168"/><circle cx="52.8" cy="35.8" r=".8" fill="#FFFFFF"/>' +
      '<ellipse cx="59" cy="43" rx="3.4" ry="2" fill="#FF9FC9" opacity=".65"/>' +
      '<ellipse cx="67.5" cy="41.5" rx="5.5" ry="4.5" fill="#FFE6F1" stroke="#514168" stroke-width="2"/>' +
      '<circle cx="69" cy="41" r="1.1" fill="#514168"/>' +
      '<path d="M35 83h10M50 83h9" stroke="#DCC6F5" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M77 20l1.5 3.5l3.5 1.5l-3.5 1.5l-1.5 3.5l-1.5-3.5l-3.5-1.5l3.5-1.5z" fill="#FFE066"/>',
    frog: S +
      '<circle cx="34" cy="30" r="11" fill="#A7E8C6" ' + I + '/><circle cx="66" cy="30" r="11" fill="#A7E8C6" ' + I + '/>' +
      '<ellipse cx="50" cy="60" rx="34" ry="26" fill="#A7E8C6" ' + I + '/>' +
      '<ellipse cx="50" cy="68" rx="20" ry="13" fill="#D8F5E6"/>' +
      '<circle cx="34" cy="30" r="4" fill="#514168"/><circle cx="66" cy="30" r="4" fill="#514168"/>' +
      '<path d="M38 56q12 10 24 0" fill="none" stroke="#514168" stroke-width="3.2" stroke-linecap="round"/>',
    actionfigure: '<ellipse cx="50" cy="95" rx="28" ry="3.8" fill="#514168" opacity=".14"/>' +
      // Flowing superhero cape
      '<path d="M38 44L16 79q18 8 34 3q16 5 34-3L62 44z" fill="#FF6B81" stroke="#514168" stroke-width="2.5" stroke-linejoin="round"/>' +
      // Heroic legs & red boots
      '<path d="M40 69h8v17h-8zM52 69h8v17h-8z" fill="#5DA3FA" stroke="#514168" stroke-width="2.3" stroke-linejoin="round"/>' +
      '<path d="M38 82h11v6q0 3-4 3h-6q-3 0-3-3zM51 82h11v6q0 3-4 3h-6q-3 0-3-3z" fill="#FF6B81" stroke="#514168" stroke-width="2.3" stroke-linejoin="round"/>' +
      // Strong arms & gloves
      '<path d="M37 46Q26 42 23 32" fill="none" stroke="#514168" stroke-width="9.5" stroke-linecap="round"/>' +
      '<path d="M37 46Q26 42 23 32" fill="none" stroke="#7FB7EE" stroke-width="4.8" stroke-linecap="round"/>' +
      '<circle cx="22.5" cy="31" r="4.5" fill="#FF6B81" stroke="#514168" stroke-width="2.2"/>' +
      '<path d="M63 46Q73 50 70 61" fill="none" stroke="#514168" stroke-width="9.5" stroke-linecap="round"/>' +
      '<path d="M63 46Q73 50 70 61" fill="none" stroke="#7FB7EE" stroke-width="4.8" stroke-linecap="round"/>' +
      '<circle cx="69.5" cy="61.5" r="4.5" fill="#FF6B81" stroke="#514168" stroke-width="2.2"/>' +
      // Chest torso + belt + star emblem
      '<path d="M34 44h32l-4 27H38z" fill="#7FB7EE" stroke="#514168" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<rect x="37" y="64" width="26" height="6" rx="2.5" fill="#FFE066" stroke="#514168" stroke-width="2"/>' +
      '<path d="M50 47l2.5 5l5.5 .7l-4 3.8l1 5.5l-5-2.7l-5 2.7l1-5.5l-4-3.8l5.5-.7z" fill="#FFE066" stroke="#514168" stroke-width="1.6" stroke-linejoin="round"/>' +
      // Head, hair & hero domino mask
      '<rect x="46.5" y="38" width="7" height="7" rx="2" fill="#FAD6BE" stroke="#514168" stroke-width="2"/>' +
      '<ellipse cx="50" cy="26.5" rx="13.5" ry="12.5" fill="#FAD6BE" stroke="#514168" stroke-width="2.5"/>' +
      '<path d="M36 25c0-10 7-15 14-15s14 5 14 15l-4-4l-4 3l-5-4l-5 4l-4-3z" fill="#6F4E37" stroke="#514168" stroke-width="2.3" stroke-linejoin="round"/>' +
      '<path d="M38 24.5h24v6.5q-6 1.5-10-1q-2-1.5-4 0q-4 2.5-10 1z" fill="#FF6B81" stroke="#514168" stroke-width="2" stroke-linejoin="round"/>' +
      '<ellipse cx="44.2" cy="27.2" rx="2.4" ry="1.9" fill="#FFFFFF"/><ellipse cx="55.8" cy="27.2" rx="2.4" ry="1.9" fill="#FFFFFF"/>' +
      '<circle cx="44.5" cy="27.2" r="1.2" fill="#514168"/><circle cx="55.5" cy="27.2" r="1.2" fill="#514168"/>' +
      '<path d="M46 33.8q4 3 8 0" fill="none" stroke="#514168" stroke-width="2" stroke-linecap="round"/>',
    puppet: S +
      '<path d="M26 92V44q0-28 24-28t24 28v48z" fill="#F8B9D5" ' + I + '/>' +
      '<path d="M16 56l14 6M84 56l-14 6" stroke="#F8B9D5" stroke-width="14" stroke-linecap="round"/>' +
      '<circle cx="40" cy="34" r="7" fill="#FFFFFF" stroke="#514168" stroke-width="3"/>' +
      '<circle cx="60" cy="34" r="7" fill="#FFFFFF" stroke="#514168" stroke-width="3"/>' +
      '<circle cx="41" cy="35" r="3" fill="#514168"/><circle cx="61" cy="35" r="3" fill="#514168"/>' +
      '<path d="M36 52q14 12 28 0" fill="#FF8CB8" stroke="#514168" stroke-width="3" stroke-linecap="round"/>',
    tent: S +
      '<path d="M50 14L12 88h76z" fill="#FFE58F" ' + I + '/>' +
      '<path d="M50 40L36 88h28z" fill="#514168"/>' +
      '<path d="M40 6L50 20 60 6" fill="none" stroke="#D9A066" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M28 56h12M60 56h12" stroke="#FF8CB8" stroke-width="4.5" stroke-linecap="round"/>',
    magicwand: S +
      '<path d="M20 88l48-48" stroke="#514168" stroke-width="12" stroke-linecap="round"/>' +
      '<path d="M20 88l48-48" stroke="#DCC6F5" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M72 10l6 12 13 2-9 9 2 13-12-6-12 6 2-13-9-9 13-2z" fill="#FFE58F" ' + I + '/>',
    bubblewand: S +
      '<path d="M34 90l22-38" stroke="#FF8CB8" stroke-width="8" stroke-linecap="round"/>' +
      '<circle cx="62" cy="38" r="16" fill="none" stroke="#514168" stroke-width="9"/>' +
      '<circle cx="62" cy="38" r="16" fill="none" stroke="#FF8CB8" stroke-width="4.5"/>' +
      '<circle cx="24" cy="24" r="10" fill="#D7EEFC" stroke="#514168" stroke-width="2.8"/>' +
      '<circle cx="38" cy="40" r="6" fill="#F8B9D5" stroke="#514168" stroke-width="2.4"/>',
    pinwheel: S +
      '<path d="M50 48v44" stroke="#D9A066" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M50 44L28 16h26z" fill="#FF9F9F" ' + I + '/>' +
      '<path d="M50 44l28-22v26z" fill="#FFE58F" ' + I + '/>' +
      '<path d="M50 44l22 28H46z" fill="#A7E8C6" ' + I + '/>' +
      '<path d="M50 44L22 66V40z" fill="#A9D9FA" ' + I + '/>' +
      '<circle cx="50" cy="44" r="7" fill="#FFFFFF" stroke="#514168" stroke-width="3"/>',
    magnifying: S +
      '<path d="M62 62l24 24" stroke="#514168" stroke-width="14" stroke-linecap="round"/>' +
      '<path d="M62 62l24 24" stroke="#D9A066" stroke-width="7" stroke-linecap="round"/>' +
      '<circle cx="42" cy="42" r="28" fill="#D7EEFC" ' + I + '/>' +
      '<path d="M26 34q6-10 18-12" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>',
    binoculars: S +
      '<rect x="12" y="34" width="32" height="52" rx="10" fill="#6F6A86" ' + I + '/>' +
      '<rect x="56" y="34" width="32" height="52" rx="10" fill="#6F6A86" ' + I + '/>' +
      '<rect x="40" y="42" width="20" height="16" rx="4" fill="#A9D9FA" ' + I + '/>' +
      '<ellipse cx="28" cy="80" rx="14" ry="8" fill="#A9D9FA" stroke="#514168" stroke-width="3"/>' +
      '<ellipse cx="72" cy="80" rx="14" ry="8" fill="#A9D9FA" stroke="#514168" stroke-width="3"/>',
    walkietalkie: S +
      '<path d="M36 28V10" stroke="#514168" stroke-width="6" stroke-linecap="round"/>' +
      '<rect x="28" y="26" width="44" height="66" rx="10" fill="#A7E8C6" ' + I + '/>' +
      '<rect x="36" y="36" width="28" height="20" rx="4" fill="#D7EEFC" stroke="#514168" stroke-width="2.6"/>' +
      '<path d="M36 68h28M36 76h28" stroke="#514168" stroke-width="3.6" stroke-linecap="round"/>',
    stethoscope: S +
      '<path d="M26 22v22q0 24 24 24t24-24V22" fill="none" stroke="#514168" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M50 68v10q0 12 16 12t16-12" fill="none" stroke="#514168" stroke-width="6" stroke-linecap="round"/>' +
      '<circle cx="82" cy="70" r="10" fill="#A9D9FA" ' + I + '/>' +
      '<circle cx="26" cy="20" r="5" fill="#FF8CB8"/><circle cx="74" cy="20" r="5" fill="#FF8CB8"/>',
    // ---- Music & sound toys ----
    xylophone: S +
      '<rect x="10" y="26" width="16" height="58" rx="6" fill="#FF9F9F" ' + I + '/>' +
      '<rect x="30" y="30" width="16" height="52" rx="6" fill="#FFE58F" ' + I + '/>' +
      '<rect x="50" y="34" width="16" height="46" rx="6" fill="#A7E8C6" ' + I + '/>' +
      '<rect x="70" y="38" width="16" height="40" rx="6" fill="#A9D9FA" ' + I + '/>' +
      '<circle cx="18" cy="40" r="3" fill="#514168"/><circle cx="38" cy="42" r="3" fill="#514168"/>' +
      '<circle cx="58" cy="45" r="3" fill="#514168"/><circle cx="78" cy="48" r="3" fill="#514168"/>',
    tambourine: S +
      '<ellipse cx="50" cy="56" rx="38" ry="28" fill="#E8B87A" ' + I + '/>' +
      '<ellipse cx="50" cy="52" rx="28" ry="18" fill="#FFF9EF" stroke="#514168" stroke-width="3"/>' +
      '<circle cx="20" cy="52" r="6" fill="#FFE58F" stroke="#514168" stroke-width="2.6"/>' +
      '<circle cx="80" cy="52" r="6" fill="#FFE58F" stroke="#514168" stroke-width="2.6"/>' +
      '<circle cx="50" cy="26" r="6" fill="#FFE58F" stroke="#514168" stroke-width="2.6"/>' +
      '<circle cx="50" cy="84" r="6" fill="#FFE58F" stroke="#514168" stroke-width="2.6"/>',
    maraca: S +
      '<path d="M22 86l24-24" stroke="#D9A066" stroke-width="11" stroke-linecap="round"/>' +
      '<ellipse cx="62" cy="38" rx="26" ry="22" fill="#FFE58F" transform="rotate(-45 62 38)" ' + I + '/>' +
      '<path d="M44 36l22 22M52 24l24 24" stroke="#FF8CB8" stroke-width="5" stroke-linecap="round"/>',
    whistle: S +
      '<path d="M12 48h46a24 24 0 1 1-14 30H22L12 64z" fill="#A9D9FA" ' + I + '/>' +
      '<circle cx="62" cy="58" r="7" fill="#FFFFFF" stroke="#514168" stroke-width="3"/>' +
      '<rect x="34" y="40" width="12" height="10" rx="2" fill="#FFE58F" stroke="#514168" stroke-width="2.4"/>',
    bell: S +
      '<circle cx="50" cy="18" r="7" fill="#FFE58F" ' + I + '/>' +
      '<path d="M22 72q0-46 28-46t28 46z" fill="#FFD84D" ' + I + '/>' +
      '<rect x="14" y="70" width="72" height="12" rx="6" fill="#FFE58F" ' + I + '/>' +
      '<circle cx="50" cy="86" r="8" fill="#F2B640" ' + I + '/>',
    megaphone: S +
      '<path d="M32 62v22q0 6 6 6h6q6 0 6-6V68" fill="#514168"/>' +
      '<path d="M12 46h22l44-22v56L34 58H12z" fill="#FF9F9F" ' + I + '/>' +
      '<ellipse cx="78" cy="52" rx="8" ry="28" fill="#FFE58F" ' + I + '/>',
    // ---- Fidget, puzzle & tabletop toys ----
    spinner: S +
      '<circle cx="50" cy="24" r="16" fill="#A9D9FA" ' + I + '/>' +
      '<circle cx="24" cy="70" r="16" fill="#F8B9D5" ' + I + '/>' +
      '<circle cx="76" cy="70" r="16" fill="#A7E8C6" ' + I + '/>' +
      '<circle cx="50" cy="54" r="18" fill="#FFE58F" ' + I + '/>' +
      '<circle cx="50" cy="54" r="7" fill="#FFFFFF" stroke="#514168" stroke-width="3"/>',
    popit: S +
      '<rect x="14" y="18" width="72" height="72" rx="14" fill="#FFFFFF" ' + I + '/>' +
      '<rect x="18" y="22" width="64" height="20" rx="8" fill="#FF9F9F"/>' +
      '<rect x="18" y="44" width="64" height="20" rx="8" fill="#FFE58F"/>' +
      '<rect x="18" y="66" width="64" height="20" rx="8" fill="#A7E8C6"/>' +
      [[32, 32], [50, 32], [68, 32], [32, 54], [50, 54], [68, 54], [32, 76], [50, 76], [68, 76]]
        .map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="7" fill="#FFFFFF" opacity=".55" stroke="#514168" stroke-width="2.4"/>'; }).join(''),
    rubikscube: S +
      '<rect x="18" y="18" width="64" height="64" rx="10" fill="#514168" ' + I + '/>' +
      '<rect x="22" y="22" width="17" height="17" rx="3" fill="#FF9F9F"/><rect x="41.5" y="22" width="17" height="17" rx="3" fill="#FFE58F"/><rect x="61" y="22" width="17" height="17" rx="3" fill="#A9D9FA"/>' +
      '<rect x="22" y="41.5" width="17" height="17" rx="3" fill="#A7E8C6"/><rect x="41.5" y="41.5" width="17" height="17" rx="3" fill="#FFFFFF"/><rect x="61" y="41.5" width="17" height="17" rx="3" fill="#FF9F9F"/>' +
      '<rect x="22" y="61" width="17" height="17" rx="3" fill="#FFE58F"/><rect x="41.5" y="61" width="17" height="17" rx="3" fill="#A9D9FA"/><rect x="61" y="61" width="17" height="17" rx="3" fill="#A7E8C6"/>',
    playdoh: S +
      '<path d="M22 36h56l-6 52H28z" fill="#FFE58F" ' + I + '/>' +
      '<rect x="18" y="20" width="64" height="18" rx="6" fill="#FF9F9F" ' + I + '/>' +
      '<ellipse cx="50" cy="60" rx="18" ry="12" fill="#FFFFFF" stroke="#514168" stroke-width="2.6"/>',
    slime: S +
      '<path d="M24 38h52v46q0 8-8 8H32q-8 0-8-8z" fill="#D7EEFC" ' + I + '/>' +
      '<path d="M24 44q8 14 18 4t18 6t16-8v38q0 8-8 8H32q-8 0-8-8z" fill="#A7E8C6" ' + I + '/>' +
      '<rect x="28" y="18" width="44" height="18" rx="6" fill="#DCC6F5" ' + I + '/>',
    chesspiece: S +
      '<circle cx="50" cy="24" r="13" fill="#E8B87A" ' + I + '/>' +
      '<path d="M36 42h28l8 38H28z" fill="#D9A066" ' + I + '/>' +
      '<rect x="22" y="78" width="56" height="12" rx="6" fill="#E8B87A" ' + I + '/>',
    checker: S +
      '<ellipse cx="50" cy="70" rx="34" ry="14" fill="#514168" ' + I + '/>' +
      '<ellipse cx="50" cy="54" rx="34" ry="14" fill="#FF9F9F" ' + I + '/>' +
      '<ellipse cx="50" cy="40" rx="34" ry="14" fill="#FFB8B8" ' + I + '/>' +
      '<ellipse cx="50" cy="40" rx="22" ry="8" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-dasharray="4 4"/>',
    piggybank: S +
      '<rect x="30" y="74" width="12" height="16" rx="4" fill="#F8B9D5" ' + I + '/>' +
      '<rect x="58" y="74" width="12" height="16" rx="4" fill="#F8B9D5" ' + I + '/>' +
      '<ellipse cx="50" cy="56" rx="34" ry="26" fill="#F8B9D5" ' + I + '/>' +
      '<rect x="40" y="34" width="20" height="5" rx="2.5" fill="#514168"/>' +
      '<ellipse cx="78" cy="58" rx="11" ry="10" fill="#FF8CB8" ' + I + '/>' +
      '<circle cx="62" cy="48" r="3" fill="#514168"/>' +
      '<path d="M34 38l-6-14 14 8" fill="#F8B9D5" ' + I + '/>',
    // ---- Extra bath, clothing & personal items ----
    toothpaste: S +
      '<path d="M22 44l50-24 14 14-24 50z" fill="#FFFFFF" ' + I + '/>' +
      '<path d="M36 52l24-12 6 6-12 24z" fill="#A9D9FA"/>' +
      '<path d="M16 74l12 12-8 8-12-12z" fill="#FF8CB8" ' + I + '/>' +
      '<path d="M72 20l14 14" stroke="#514168" stroke-width="4" stroke-linecap="round"/>',
    shampoo: S +
      '<path d="M40 16h24v12H40zM52 16l18 4" fill="none" stroke="#514168" stroke-width="5" stroke-linecap="round"/>' +
      '<rect x="28" y="28" width="44" height="62" rx="14" fill="#DCC6F5" ' + I + '/>' +
      '<rect x="36" y="48" width="28" height="24" rx="6" fill="#FFFFFF" stroke="#514168" stroke-width="2.6"/>',
    hairclip: S +
      '<path d="M14 58q0-18 22-18h46q6 0 6 12t-6 12H36q-16 0-22-6z" fill="#F8B9D5" ' + I + '/>' +
      '<circle cx="34" cy="52" r="8" fill="#FFE58F" stroke="#514168" stroke-width="2.6"/>' +
      '<path d="M52 52h26" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>',
    scrunchie: S +
      '<circle cx="50" cy="54" r="32" fill="none" stroke="#514168" stroke-width="18"/>' +
      '<circle cx="50" cy="54" r="32" fill="none" stroke="#F8B9D5" stroke-width="11" stroke-dasharray="14 6"/>' +
      '<circle cx="50" cy="54" r="18" fill="none" stroke="#514168" stroke-width="3"/>',
    watch: S +
      '<rect x="38" y="8" width="24" height="84" rx="8" fill="#A9D9FA" ' + I + '/>' +
      '<circle cx="50" cy="50" r="24" fill="#FFFFFF" ' + I + '/>' +
      '<path d="M50 50V36M50 50l10 6" stroke="#514168" stroke-width="3.6" stroke-linecap="round"/>',
    belt: S +
      '<path d="M16 42h68v24H16z" fill="#D9A066" ' + I + '/>' +
      '<rect x="36" y="34" width="28" height="40" rx="6" fill="#FFE58F" ' + I + '/>' +
      '<rect x="44" y="42" width="12" height="24" rx="3" fill="#FFF9EF" stroke="#514168" stroke-width="2.6"/>',
    boots: S +
      '<path d="M28 20h30v44h18q12 0 12 14v12H24z" fill="#FFE58F" ' + I + '/>' +
      '<path d="M24 84h64v8H24z" fill="#F2B640" ' + I + '/>' +
      '<path d="M28 20h30v12H28z" fill="#FF9F9F" stroke="#514168" stroke-width="3"/>',
    sweater: S +
      '<path d="M28 20l-20 18 10 24 12-8v36h40V54l12 8 10-24-20-18q-8 10-22 10T28 20z" fill="#DCC6F5" ' + I + '/>' +
      '<path d="M30 78h40M30 62h40" stroke="#FFFFFF" stroke-width="4" stroke-dasharray="6 5"/>',
    lunchbox: S +
      '<path d="M36 28q0-14 14-14t14 14" fill="none" stroke="#514168" stroke-width="6"/>' +
      '<rect x="14" y="28" width="72" height="60" rx="14" fill="#A9D9FA" ' + I + '/>' +
      '<path d="M14 52h72" stroke="#514168" stroke-width="3.6"/>' +
      '<rect x="42" y="46" width="16" height="14" rx="4" fill="#FFE58F" ' + I + '/>',
    thermos: S +
      '<rect x="34" y="10" width="32" height="16" rx="5" fill="#FF8CB8" ' + I + '/>' +
      '<rect x="30" y="26" width="40" height="66" rx="10" fill="#A7E8C6" ' + I + '/>' +
      '<path d="M30 50h40v20H30z" fill="#FFFFFF" stroke="#514168" stroke-width="3"/>',
    // ---- Extra kitchen & home items ----
    colander: S +
      '<path d="M6 48h8M86 48h8" stroke="#514168" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M14 44h72c0 28-16 44-36 44S14 72 14 44z" fill="#A9D9FA" ' + I + '/>' +
      '<circle cx="34" cy="60" r="3" fill="#514168"/><circle cx="50" cy="60" r="3" fill="#514168"/><circle cx="66" cy="60" r="3" fill="#514168"/>' +
      '<circle cx="42" cy="72" r="3" fill="#514168"/><circle cx="58" cy="72" r="3" fill="#514168"/>',
    rollingpin: S +
      '<rect x="8" y="44" width="16" height="16" rx="6" fill="#FF9F9F" ' + I + '/>' +
      '<rect x="76" y="44" width="16" height="16" rx="6" fill="#FF9F9F" ' + I + '/>' +
      '<rect x="22" y="34" width="56" height="36" rx="10" fill="#E8B87A" ' + I + '/>' +
      '<path d="M32 44h36" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity=".6"/>',
    measuringcup: S +
      '<path d="M72 44h8q12 0 12 14t-12 14h-8" fill="none" stroke="#514168" stroke-width="9" stroke-linecap="round"/>' +
      '<path d="M22 30l-8 4 8 8v44q0 6 6 6h38q6 0 6-6V30z" fill="#D7EEFC" ' + I + '/>' +
      '<path d="M34 46h18M34 58h14M34 70h18" stroke="#FF8CB8" stroke-width="3.6" stroke-linecap="round"/>',
    cookiecutter: S +
      '<path d="M50 12l11 22 25 4-18 17 4 25-22-12-22 12 4-25-18-17 25-4z" fill="none" stroke="#514168" stroke-width="11" stroke-linejoin="round"/>' +
      '<path d="M50 12l11 22 25 4-18 17 4 25-22-12-22 12 4-25-18-17 25-4z" fill="none" stroke="#C7C1DA" stroke-width="5" stroke-linejoin="round"/>',
    muffintin: S +
      '<rect x="10" y="24" width="80" height="58" rx="10" fill="#C7C1DA" ' + I + '/>' +
      [[28, 42], [50, 42], [72, 42], [28, 64], [50, 64], [72, 64]]
        .map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="8" fill="#A59DBF" stroke="#514168" stroke-width="2.6"/>'; }).join(''),
    pot: S +
      '<path d="M8 50h10M82 50h10" stroke="#514168" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M18 44h64v32q0 14-14 14H32q-14 0-14-14z" fill="#FF9F9F" ' + I + '/>' +
      '<path d="M14 44q36-22 72 0z" fill="#FFB8B8" ' + I + '/>' +
      '<circle cx="50" cy="28" r="6" fill="#FFE58F" ' + I + '/>',
    pan: S +
      '<path d="M62 56l28-14" stroke="#514168" stroke-width="12" stroke-linecap="round"/>' +
      '<path d="M62 56l28-14" stroke="#D9A066" stroke-width="6" stroke-linecap="round"/>' +
      '<ellipse cx="38" cy="58" rx="28" ry="20" fill="#6F6A86" ' + I + '/>' +
      '<ellipse cx="38" cy="56" rx="20" ry="13" fill="#8C86A3"/>',
    broom: S +
      '<path d="M50 10v44" stroke="#D9A066" stroke-width="8" stroke-linecap="round"/>' +
      '<path d="M32 54h36l12 36H20z" fill="#FFE58F" ' + I + '/>' +
      '<path d="M32 62h36" stroke="#FF8CB8" stroke-width="5"/>' +
      '<path d="M34 74v14M44 74v14M56 74v14M66 74v14" stroke="#F2B640" stroke-width="3" stroke-linecap="round"/>',
    // ---- Extra art, desk & explorer items ----
    clipboard: S +
      '<rect x="18" y="18" width="64" height="74" rx="8" fill="#D9A066" ' + I + '/>' +
      '<rect x="26" y="28" width="48" height="56" rx="4" fill="#FFFFFF" stroke="#514168" stroke-width="2.6"/>' +
      '<rect x="36" y="10" width="28" height="16" rx="5" fill="#C7C1DA" ' + I + '/>' +
      '<path d="M34 44h32M34 56h32M34 68h22" stroke="#C7C1DA" stroke-width="3.6" stroke-linecap="round"/>',
    folder: S +
      '<path d="M12 28q0-6 6-6h22l8 10h34q6 0 6 6v44q0 6-6 6H18q-6 0-6-6z" fill="#FFE58F" ' + I + '/>' +
      '<rect x="20" y="34" width="60" height="20" rx="3" fill="#FFFFFF" stroke="#514168" stroke-width="2.4"/>' +
      '<path d="M12 44h76v38q0 6-6 6H18q-6 0-6-6z" fill="#FFE066" ' + I + '/>' +
      '<rect x="36" y="56" width="28" height="12" rx="4" fill="#FFFFFF" stroke="#514168" stroke-width="2.2"/>',
    paperclip: S +
      '<path d="M62 24v44q0 16-14 16t-14-16V28q0-10 10-10t10 10v34q0 6-4 6t-4-6V34" fill="none" stroke="#514168" stroke-width="11" stroke-linecap="round"/>' +
      '<path d="M62 24v44q0 16-14 16t-14-16V28q0-10 10-10t10 10v34q0 6-4 6t-4-6V34" fill="none" stroke="#A9D9FA" stroke-width="5" stroke-linecap="round"/>',
    sticky: S +
      '<path d="M18 18h64v50L66 84H18z" fill="#FFE58F" ' + I + '/>' +
      '<path d="M66 68h16L66 84z" fill="#F2B640" ' + I + '/>' +
      '<path d="M30 40h34M30 52h26" stroke="#D9A066" stroke-width="3.6" stroke-linecap="round"/>',
    paintbrush: S +
      '<path d="M18 88l42-46 8 8-44 42q-5 3-6-4z" fill="#D9A066" ' + I + '/>' +
      '<path d="M56 44l8-8 8 8-8 8z" fill="#C7C1DA" stroke="#514168" stroke-width="2.6"/>' +
      '<path d="M64 36q14-18 22-8q6 14-14 24z" fill="#FF8CB8" ' + I + '/>' +
      '<path d="M72 28q4-4 8-2" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>',
    paintpalette: S +
      '<path d="M50 16c24 0 38 16 38 36c0 16-12 22-22 20c-8-2-10 6-4 12c-16 8-48-2-48-34c0-20 14-34 36-34z" fill="#F2D2A9" ' + I + '/>' +
      '<circle cx="32" cy="40" r="6" fill="#FF9F9F"/><circle cx="48" cy="30" r="6" fill="#FFE58F"/>' +
      '<circle cx="66" cy="36" r="6" fill="#A9D9FA"/><circle cx="70" cy="54" r="6" fill="#A7E8C6"/>' +
      '<circle cx="34" cy="64" r="6" fill="#FFFFFF" stroke="#514168" stroke-width="2.6"/>',
    calendar: S +
      '<rect x="14" y="22" width="72" height="68" rx="10" fill="#FFFFFF" ' + I + '/>' +
      '<rect x="14" y="22" width="72" height="22" rx="8" fill="#FF9F9F" ' + I + '/>' +
      '<rect x="30" y="12" width="8" height="16" rx="4" fill="#514168"/><rect x="62" y="12" width="8" height="16" rx="4" fill="#514168"/>' +
      '<circle cx="34" cy="60" r="4" fill="#A9D9FA"/><circle cx="50" cy="60" r="4" fill="#FFE58F"/><circle cx="66" cy="60" r="4" fill="#A7E8C6"/>' +
      '<circle cx="34" cy="74" r="4" fill="#F8B9D5"/><circle cx="50" cy="74" r="4" fill="#DCC6F5"/>',
    compass: S +
      '<circle cx="50" cy="54" r="34" fill="#FFE58F" ' + I + '/>' +
      '<circle cx="50" cy="54" r="26" fill="#FFFFFF" stroke="#514168" stroke-width="3"/>' +
      '<polygon points="50,32 58,54 50,76 42,54" fill="#FF9F9F" stroke="#514168" stroke-width="2.6"/>',
    globe: S +
      '<path d="M24 88h52M50 76v12" stroke="#514168" stroke-width="6" stroke-linecap="round"/>' +
      '<circle cx="50" cy="44" r="28" fill="#A9D9FA" ' + I + '/>' +
      '<path d="M36 32q8-6 14 4t-2 16t-14-4zM60 44q10-2 12 8t-10 8z" fill="#A7E8C6"/>' +
      '<path d="M20 44q30 34 60 0" fill="none" stroke="#514168" stroke-width="3.4"/>',
    // ---- Extended toys, pretend play & dress-up ----
    dollhouse: S +
      '<path d="M16 42L50 14l34 28z" fill="#FF9F9F" ' + I + '/>' +
      '<rect x="22" y="42" width="56" height="48" rx="4" fill="#FFF4D6" ' + I + '/>' +
      '<path d="M22 66h56M50 42v48" stroke="#514168" stroke-width="3.6"/>' +
      '<rect x="30" y="48" width="12" height="12" rx="2" fill="#A9D9FA" stroke="#514168" stroke-width="2.4"/>' +
      '<rect x="58" y="48" width="12" height="12" rx="2" fill="#F8B9D5" stroke="#514168" stroke-width="2.4"/>' +
      '<path d="M30 90V74q6-6 12 0v16z" fill="#A7E8C6" stroke="#514168" stroke-width="2.6"/>' +
      '<rect x="58" y="74" width="14" height="10" rx="2" fill="#FFE58F" stroke="#514168" stroke-width="2.2"/>',
    castle: S +
      '<rect x="14" y="34" width="20" height="56" rx="4" fill="#F2D2A9" ' + I + '/>' +
      '<rect x="66" y="34" width="20" height="56" rx="4" fill="#F2D2A9" ' + I + '/>' +
      '<rect x="30" y="46" width="40" height="44" rx="2" fill="#FFE58F" ' + I + '/>' +
      '<path d="M10 34l14-20 14 20zM62 34l14-20 14 20z" fill="#FF8CB8" ' + I + '/>' +
      '<path d="M32 46v-8h8v8h6v-8h8v8h6v-8h8v8" fill="#FFE58F" stroke="#514168" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M40 90V72q10-12 20 0v18z" fill="#A9D9FA" ' + I + '/>',
    plushbunny: S +
      '<ellipse cx="38" cy="24" rx="7" ry="18" transform="rotate(-10 38 24)" fill="#FFFFFF" ' + I + '/>' +
      '<ellipse cx="62" cy="24" rx="7" ry="18" transform="rotate(10 62 24)" fill="#FFFFFF" ' + I + '/>' +
      '<ellipse cx="38" cy="25" rx="3.2" ry="11" transform="rotate(-10 38 25)" fill="#F8B9D5"/>' +
      '<ellipse cx="62" cy="25" rx="3.2" ry="11" transform="rotate(10 62 25)" fill="#F8B9D5"/>' +
      '<ellipse cx="50" cy="76" rx="20" ry="16" fill="#FFFFFF" ' + I + '/>' +
      '<circle cx="50" cy="48" r="19" fill="#FFFFFF" ' + I + '/>' +
      '<circle cx="43" cy="46" r="3" fill="#514168"/><circle cx="57" cy="46" r="3" fill="#514168"/>' +
      '<ellipse cx="50" cy="52" rx="4" ry="2.6" fill="#FF8CB8"/>' +
      '<ellipse cx="36" cy="53" rx="4" ry="2.5" fill="#F8B9D5" opacity=".7"/><ellipse cx="64" cy="53" rx="4" ry="2.5" fill="#F8B9D5" opacity=".7"/>',
    plushcat: S +
      '<path d="M28 42l4-24 18 14zM72 42l-4-24-18 14z" fill="#FFB35C" ' + I + '/>' +
      '<ellipse cx="50" cy="76" rx="20" ry="15" fill="#FFE58F" ' + I + '/>' +
      '<circle cx="50" cy="50" r="21" fill="#FFB35C" ' + I + '/>' +
      '<circle cx="42" cy="48" r="3.2" fill="#514168"/><circle cx="58" cy="48" r="3.2" fill="#514168"/>' +
      '<path d="M46 55h8l-4 4z" fill="#FF8CB8"/>' +
      '<path d="M26 52h10M26 57h10M64 52h10M64 57h10" stroke="#514168" stroke-width="2.4" stroke-linecap="round"/>',
    plushdog: S +
      '<ellipse cx="26" cy="48" rx="9" ry="18" transform="rotate(14 26 48)" fill="#B87A4A" ' + I + '/>' +
      '<ellipse cx="74" cy="48" rx="9" ry="18" transform="rotate(-14 74 48)" fill="#B87A4A" ' + I + '/>' +
      '<ellipse cx="50" cy="76" rx="21" ry="15" fill="#D9A066" ' + I + '/>' +
      '<circle cx="50" cy="48" r="21" fill="#D9A066" ' + I + '/>' +
      '<ellipse cx="50" cy="56" rx="11" ry="8" fill="#FFF4D6"/>' +
      '<circle cx="42" cy="44" r="3.2" fill="#514168"/><circle cx="58" cy="44" r="3.2" fill="#514168"/>' +
      '<ellipse cx="50" cy="53" rx="4.5" ry="3.2" fill="#514168"/>',
    top: S +
      '<rect x="44" y="14" width="12" height="14" rx="4" fill="#FFE58F" ' + I + '/>' +
      '<path d="M16 48q34-26 68 0L50 92z" fill="#A9D9FA" ' + I + '/>' +
      '<path d="M22 48h56" stroke="#FF8CB8" stroke-width="6"/>' +
      '<path d="M32 62h36" stroke="#FFE58F" stroke-width="5"/>',
    kaleidoscope: S +
      '<g transform="rotate(-24 50 54)">' +
      '<rect x="14" y="40" width="72" height="28" rx="8" fill="#DCC6F5" ' + I + '/>' +
      '<rect x="28" y="40" width="14" height="28" fill="#FFE58F" stroke="#514168" stroke-width="3"/>' +
      '<rect x="56" y="40" width="14" height="28" fill="#A7E8C6" stroke="#514168" stroke-width="3"/>' +
      '<ellipse cx="86" cy="54" rx="6" ry="14" fill="#FF8CB8" ' + I + '/>' +
      '<ellipse cx="14" cy="54" rx="5" ry="11" fill="#514168"/></g>',
    jackbox: S +
      '<path d="M50 42v-8M42 40h16M44 32h12" fill="none" stroke="#514168" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="50" cy="24" r="11" fill="#FFE58F" ' + I + '/>' +
      '<path d="M40 16l10-10 10 10z" fill="#FF8CB8" ' + I + '/>' +
      '<circle cx="46" cy="23" r="2.2" fill="#514168"/><circle cx="54" cy="23" r="2.2" fill="#514168"/>' +
      '<rect x="26" y="48" width="48" height="42" rx="6" fill="#A9D9FA" ' + I + '/>' +
      '<path d="M50 58l3 6 6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1z" fill="#FFE58F" stroke="#514168" stroke-width="2"/>',
    abacus: S +
      '<rect x="14" y="20" width="72" height="68" rx="8" fill="#D9A066" ' + I + '/>' +
      '<rect x="22" y="28" width="56" height="52" rx="4" fill="#FFF9EF" stroke="#514168" stroke-width="2.6"/>' +
      '<path d="M22 41h56M22 54h56M22 67h56" stroke="#514168" stroke-width="2.8"/>' +
      '<circle cx="34" cy="41" r="5" fill="#FF9F9F" stroke="#514168" stroke-width="2"/><circle cx="46" cy="41" r="5" fill="#FF9F9F" stroke="#514168" stroke-width="2"/>' +
      '<circle cx="58" cy="54" r="5" fill="#A7E8C6" stroke="#514168" stroke-width="2"/><circle cx="70" cy="54" r="5" fill="#A7E8C6" stroke="#514168" stroke-width="2"/>' +
      '<circle cx="34" cy="67" r="5" fill="#A9D9FA" stroke="#514168" stroke-width="2"/><circle cx="64" cy="67" r="5" fill="#FFE58F" stroke="#514168" stroke-width="2"/>',
    boardgame: S +
      '<rect x="14" y="20" width="72" height="66" rx="10" fill="#A7E8C6" ' + I + '/>' +
      '<rect x="22" y="28" width="56" height="50" rx="5" fill="#FFFFFF" stroke="#514168" stroke-width="2.6"/>' +
      '<rect x="26" y="32" width="16" height="14" rx="2" fill="#FF9F9F"/><rect x="42" y="32" width="16" height="14" rx="2" fill="#FFE58F"/>' +
      '<rect x="58" y="32" width="16" height="14" rx="2" fill="#A9D9FA"/><rect x="26" y="46" width="16" height="14" rx="2" fill="#DCC6F5"/>' +
      '<rect x="58" y="46" width="16" height="14" rx="2" fill="#F8B9D5"/><rect x="26" y="60" width="16" height="14" rx="2" fill="#FFE58F"/>' +
      '<rect x="42" y="60" width="16" height="14" rx="2" fill="#A9D9FA"/><rect x="58" y="60" width="16" height="14" rx="2" fill="#FF9F9F"/>' +
      '<circle cx="50" cy="53" r="6" fill="#FF8CB8" stroke="#514168" stroke-width="2.4"/>',
    cape: S +
      '<path d="M32 20h36l18 68q-36 8-72 0z" fill="#FF8CB8" ' + I + '/>' +
      '<path d="M34 22q16 14 32 0" fill="none" stroke="#FFE58F" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M50 38l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#FFE58F" stroke="#514168" stroke-width="2.4"/>',
    mask: S +
      '<path d="M12 46q18-18 38-4q20-14 38 4q0 28-22 24q-12-2-16-12q-4 10-16 12q-22 4-22-24z" fill="#DCC6F5" ' + I + '/>' +
      '<ellipse cx="34" cy="52" rx="10" ry="7" fill="#FFFFFF" stroke="#514168" stroke-width="3"/>' +
      '<ellipse cx="66" cy="52" rx="10" ry="7" fill="#FFFFFF" stroke="#514168" stroke-width="3"/>',
    tiara: S +
      '<path d="M14 68c0-20 14-14 20-26l16-24 16 24c6 12 20 6 20 26z" fill="#FFE58F" ' + I + '/>' +
      '<circle cx="50" cy="34" r="6" fill="#FF8CB8" stroke="#514168" stroke-width="2.4"/>' +
      '<circle cx="30" cy="52" r="4.5" fill="#A9D9FA" stroke="#514168" stroke-width="2"/>' +
      '<circle cx="70" cy="52" r="4.5" fill="#A9D9FA" stroke="#514168" stroke-width="2"/>',
    partyhat: S +
      '<path d="M50 18L18 84h64z" fill="#A9D9FA" ' + I + '/>' +
      '<path d="M38 46l24-8M30 66l40-12" stroke="#FFE58F" stroke-width="6" stroke-linecap="round"/>' +
      '<circle cx="50" cy="18" r="9" fill="#FF8CB8" ' + I + '/>',
    telescope: S +
      '<path d="M50 58L28 90M50 58l22 32M50 58v30" stroke="#514168" stroke-width="5" stroke-linecap="round"/>' +
      '<g transform="rotate(-24 50 42)">' +
      '<rect x="14" y="34" width="66" height="18" rx="6" fill="#A9D9FA" ' + I + '/>' +
      '<rect x="66" y="30" width="18" height="26" rx="5" fill="#FFE58F" ' + I + '/></g>',
    camera: S +
      '<path d="M34 30l6-10h20l6 10z" fill="#DCC6F5" ' + I + '/>' +
      '<rect x="14" y="30" width="72" height="54" rx="12" fill="#F8B9D5" ' + I + '/>' +
      '<circle cx="50" cy="57" r="17" fill="#FFFFFF" ' + I + '/>' +
      '<circle cx="50" cy="57" r="10" fill="#A9D9FA" stroke="#514168" stroke-width="2.6"/>' +
      '<circle cx="28" cy="42" r="4" fill="#FFE58F"/>',
    // ---- Extended music, sports & outdoor play ----
    guitar: S +
      '<g transform="rotate(-38 50 54)">' +
      '<rect x="44" y="8" width="12" height="44" rx="4" fill="#D9A066" ' + I + '/>' +
      '<rect x="41" y="4" width="18" height="12" rx="4" fill="#B87A4A" ' + I + '/>' +
      '<ellipse cx="50" cy="68" rx="22" ry="20" fill="#FFB35C" ' + I + '/>' +
      '<ellipse cx="50" cy="50" rx="15" ry="13" fill="#FFB35C" ' + I + '/>' +
      '<circle cx="50" cy="58" r="7" fill="#514168"/>' +
      '<rect x="44" y="74" width="12" height="5" rx="2" fill="#514168"/></g>',
    piano: S +
      '<rect x="10" y="28" width="80" height="54" rx="8" fill="#FFFFFF" ' + I + '/>' +
      '<path d="M26 28v54M42 28v54M58 28v54M74 28v54" stroke="#514168" stroke-width="2.8"/>' +
      '<rect x="20" y="28" width="12" height="30" rx="3" fill="#514168"/>' +
      '<rect x="36" y="28" width="12" height="30" rx="3" fill="#514168"/>' +
      '<rect x="68" y="28" width="12" height="30" rx="3" fill="#514168"/>',
    recorder: S +
      '<g transform="rotate(-38 50 52)">' +
      '<rect x="42" y="10" width="16" height="78" rx="7" fill="#FFF4D6" ' + I + '/>' +
      '<rect x="40" y="18" width="20" height="7" rx="3" fill="#FF8CB8" stroke="#514168" stroke-width="2.4"/>' +
      '<circle cx="50" cy="40" r="3" fill="#514168"/><circle cx="50" cy="50" r="3" fill="#514168"/>' +
      '<circle cx="50" cy="60" r="3" fill="#514168"/><circle cx="50" cy="70" r="3" fill="#514168"/></g>',
    harmonica: S +
      '<rect x="10" y="34" width="80" height="36" rx="10" fill="#A9D9FA" ' + I + '/>' +
      '<rect x="16" y="54" width="68" height="10" rx="4" fill="#514168"/>' +
      '<path d="M26 54v10M36 54v10M46 54v10M56 54v10M66 54v10M76 54v10" stroke="#FFE58F" stroke-width="2.6"/>' +
      '<path d="M20 44h60" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity=".7"/>',
    triangle: S +
      '<path d="M50 18L18 78h60" fill="none" stroke="#514168" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M50 18L18 78h60" fill="none" stroke="#C7C1DA" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M50 8v10" stroke="#FF8CB8" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M62 24l24 58" stroke="#D9A066" stroke-width="6" stroke-linecap="round"/>',
    microphone: S +
      '<path d="M36 52l-14 34 10 4 14-34z" fill="#514168" ' + I + '/>' +
      '<circle cx="58" cy="36" r="20" fill="#C7C1DA" ' + I + '/>' +
      '<path d="M44 28h28M42 36h32M44 44h28M50 18v36M66 18v36" stroke="#514168" stroke-width="2.2" opacity=".45"/>' +
      '<path d="M38 46l16 14" stroke="#FF8CB8" stroke-width="6" stroke-linecap="round"/>',
    headphones: S +
      '<path d="M22 56V46a28 28 0 0 1 56 0v10" fill="none" stroke="#514168" stroke-width="11" stroke-linecap="round"/>' +
      '<path d="M22 56V46a28 28 0 0 1 56 0v10" fill="none" stroke="#A9D9FA" stroke-width="5" stroke-linecap="round"/>' +
      '<rect x="14" y="50" width="16" height="32" rx="8" fill="#FF8CB8" ' + I + '/>' +
      '<rect x="70" y="50" width="16" height="32" rx="8" fill="#FF8CB8" ' + I + '/>',
    baseball: S +
      '<circle cx="50" cy="54" r="35" fill="#FFFFFF" ' + I + '/>' +
      '<path d="M28 28q18 26 0 52M72 28q-18 26 0 52" fill="none" stroke="#FF7A7A" stroke-width="3.6" stroke-dasharray="4 5" stroke-linecap="round"/>' +
      '<circle cx="50" cy="54" r="35" fill="none" ' + I + '/>',
    baseballbat: S +
      '<g transform="rotate(-40 50 54)">' +
      '<path d="M46 10h8l5 56q1 14-9 18q-10-4-9-18z" fill="#F2D2A9" ' + I + '/>' +
      '<rect x="44" y="10" width="12" height="22" rx="3" fill="#FF8CB8" stroke="#514168" stroke-width="2.4"/></g>',
    golfball: S +
      '<circle cx="50" cy="54" r="33" fill="#FFFFFF" ' + I + '/>' +
      [[38, 40], [50, 36], [62, 42], [36, 54], [50, 52], [64, 56], [42, 68], [56, 70]]
        .map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.4" fill="#D7E0EC"/>'; }).join(''),
    shuttlecock: S +
      '<path d="M36 58L22 20h56L64 58z" fill="#FFFFFF" ' + I + '/>' +
      '<path d="M50 20v38M34 20l8 38M66 20l-8 38" stroke="#C7C1DA" stroke-width="2.4"/>' +
      '<path d="M36 58h28" stroke="#FF8CB8" stroke-width="5"/>' +
      '<path d="M36 62h28v10a14 14 0 0 1-28 0z" fill="#FFE58F" ' + I + '/>',
    pingpong: S +
      '<path d="M42 62L24 84l10 8 18-22z" fill="#D9A066" ' + I + '/>' +
      '<ellipse cx="58" cy="44" rx="28" ry="26" transform="rotate(-15 58 44)" fill="#FF9F9F" ' + I + '/>' +
      '<circle cx="24" cy="30" r="10" fill="#FFE58F" ' + I + '/>',
    swimring: S +
      '<circle cx="50" cy="54" r="36" fill="#FF8CB8" ' + I + '/>' +
      '<path d="M50 18v72M14 54h72" stroke="#FFFFFF" stroke-width="10"/>' +
      '<circle cx="50" cy="54" r="36" fill="none" ' + I + '/>' +
      '<circle cx="50" cy="54" r="16" fill="#FFF9EF" ' + I + '/>',
    goggles: S +
      '<path d="M12 52h76" stroke="#514168" stroke-width="6" stroke-linecap="round"/>' +
      '<rect x="16" y="38" width="30" height="28" rx="12" fill="#A9D9FA" ' + I + '/>' +
      '<rect x="54" y="38" width="30" height="28" rx="12" fill="#A9D9FA" ' + I + '/>' +
      '<path d="M46 50h8" stroke="#514168" stroke-width="5"/>' +
      '<path d="M24 44l6 6M62 44l6 6" stroke="#FFFFFF" stroke-width="3.6" stroke-linecap="round"/>',
    rollerskate: S +
      '<path d="M28 18h26v30q20 4 24 22H24z" fill="#F8B9D5" ' + I + '/>' +
      '<rect x="20" y="70" width="60" height="8" rx="4" fill="#FFE58F" ' + I + '/>' +
      '<circle cx="28" cy="84" r="8" fill="#A9D9FA" ' + I + '/><circle cx="48" cy="84" r="8" fill="#A9D9FA" ' + I + '/>' +
      '<circle cx="68" cy="84" r="8" fill="#A9D9FA" ' + I + '/>' +
      '<path d="M48 30h8M50 38h8" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>',
    helmet: S +
      '<path d="M14 60a36 36 0 0 1 72 0l-6 14H20z" fill="#A9D9FA" ' + I + '/>' +
      '<path d="M14 62h72" stroke="#FFE58F" stroke-width="7"/>' +
      '<path d="M36 34l-6 16M52 30l-2 18M68 36l4 14" stroke="#514168" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M34 74l12 16 14-16" fill="none" stroke="#514168" stroke-width="3.6" stroke-linecap="round"/>',
    // ---- Extended craft, school, desk & award items ----
    chalk: S +
      '<rect x="16" y="34" width="68" height="18" rx="6" transform="rotate(-12 50 43)" fill="#FF9F9F" ' + I + '/>' +
      '<rect x="18" y="54" width="66" height="18" rx="6" transform="rotate(8 51 63)" fill="#A9D9FA" ' + I + '/>',
    stamp: S +
      '<circle cx="50" cy="24" r="14" fill="#FF8CB8" ' + I + '/>' +
      '<rect x="42" y="34" width="16" height="22" rx="4" fill="#D9A066" ' + I + '/>' +
      '<rect x="20" y="56" width="60" height="22" rx="6" fill="#D9A066" ' + I + '/>' +
      '<rect x="22" y="76" width="56" height="10" rx="3" fill="#7b4fd6" ' + I + '/>',
    sticker: S +
      '<rect x="18" y="16" width="64" height="74" rx="10" fill="#FFFFFF" ' + I + '/>' +
      '<path d="M38 30l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#FFE58F" stroke="#514168" stroke-width="2.2"/>' +
      '<circle cx="64" cy="40" r="9" fill="#FF8CB8" stroke="#514168" stroke-width="2.2"/>' +
      '<rect x="28" y="60" width="20" height="16" rx="4" fill="#A7E8C6" stroke="#514168" stroke-width="2.2"/>' +
      '<path d="M64 60l9 16H55z" fill="#A9D9FA" stroke="#514168" stroke-width="2.2"/>',
    bead: S +
      '<path d="M16 54q18 28 34 0t34 0" fill="none" stroke="#514168" stroke-width="3.6"/>' +
      '<circle cx="24" cy="58" r="10" fill="#FF9F9F" ' + I + '/>' +
      '<circle cx="42" cy="64" r="10" fill="#FFE58F" ' + I + '/>' +
      '<circle cx="60" cy="46" r="10" fill="#A7E8C6" ' + I + '/>' +
      '<circle cx="78" cy="52" r="10" fill="#A9D9FA" ' + I + '/>',
    googlyeye: S +
      '<circle cx="50" cy="54" r="35" fill="#F3EFF9" ' + I + '/>' +
      '<circle cx="50" cy="54" r="29" fill="#FFFFFF" stroke="#C7C1DA" stroke-width="2.4"/>' +
      '<circle cx="57" cy="61" r="15" fill="#514168"/>' +
      '<circle cx="52" cy="55" r="5" fill="#FFFFFF"/><circle cx="62" cy="66" r="2.2" fill="#FFFFFF" opacity=".8"/>' +
      '<path d="M30 34q10-10 22-10" fill="none" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round"/>',
    bubblewrap: S +
      '<rect x="14" y="20" width="72" height="68" rx="8" fill="#E8F6FF" ' + I + '/>' +
      [[30, 36], [50, 36], [70, 36], [30, 54], [50, 54], [70, 54], [30, 72], [50, 72], [70, 72]]
        .map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="8" fill="#FFFFFF" stroke="#89C4E8" stroke-width="2.6"/>'; }).join(''),
    pencilcase: S +
      '<rect x="10" y="34" width="80" height="44" rx="18" fill="#DCC6F5" ' + I + '/>' +
      '<path d="M14 54h72" stroke="#514168" stroke-width="3.4" stroke-dasharray="5 4"/>' +
      '<circle cx="78" cy="54" r="6" fill="#FFE58F" stroke="#514168" stroke-width="2.6"/>',
    calculator: S +
      '<rect x="20" y="14" width="60" height="76" rx="10" fill="#A9D9FA" ' + I + '/>' +
      '<rect x="28" y="22" width="44" height="18" rx="4" fill="#D8F5E6" stroke="#514168" stroke-width="2.6"/>' +
      [[32, 50], [46, 50], [60, 50], [32, 64], [46, 64], [60, 64], [32, 78], [46, 78], [60, 78]]
        .map(function (p) { return '<rect x="' + p[0] + '" y="' + p[1] + '" width="10" height="8" rx="2" fill="#FFFFFF" stroke="#514168" stroke-width="2"/>'; }).join(''),
    hourglass: S +
      '<rect x="24" y="14" width="52" height="10" rx="4" fill="#D9A066" ' + I + '/>' +
      '<rect x="24" y="80" width="52" height="10" rx="4" fill="#D9A066" ' + I + '/>' +
      '<path d="M30 24h40L54 52l16 28H30l16-28z" fill="#E8F6FF" ' + I + '/>' +
      '<path d="M38 30h24L50 48zM34 80h32L50 62z" fill="#FFE58F"/>',
    bookmark: S +
      '<path d="M34 12h32v78L50 74 34 90z" fill="#FF8CB8" ' + I + '/>' +
      '<circle cx="50" cy="26" r="5" fill="#FFF9EF" stroke="#514168" stroke-width="2.4"/>' +
      '<path d="M50 40l4 8 8 1-6 6 2 8-8-4-8 4 2-8-6-6 8-1z" fill="#FFE58F" stroke="#514168" stroke-width="2"/>',
    trophy: S +
      '<path d="M26 24H14q0 24 18 24M74 24h12q0 24-18 24" fill="none" stroke="#514168" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M26 18h48v24q0 22-24 22T26 42z" fill="#FFE58F" ' + I + '/>' +
      '<rect x="44" y="62" width="12" height="16" fill="#FFE58F" ' + I + '/>' +
      '<rect x="30" y="76" width="40" height="14" rx="5" fill="#D9A066" ' + I + '/>',
    medal: S +
      '<path d="M30 12l16 32h8l16-32H56l-6 14-6-14z" fill="#A9D9FA" ' + I + '/>' +
      '<circle cx="50" cy="64" r="24" fill="#FFE58F" ' + I + '/>' +
      '<path d="M50 50l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#FFB35C" stroke="#514168" stroke-width="2.2"/>',
    // ---- Extended kitchen, cleaning & pretend-food ----
    teapot: S +
      '<path d="M26 52L12 42l4-8 16 10" fill="#F8B9D5" ' + I + '/>' +
      '<path d="M72 48h8q10 0 10 12t-10 12h-8" fill="none" stroke="#514168" stroke-width="8" stroke-linecap="round"/>' +
      '<ellipse cx="50" cy="62" rx="28" ry="24" fill="#F8B9D5" ' + I + '/>' +
      '<path d="M32 42q18-16 36 0z" fill="#FF8CB8" ' + I + '/>' +
      '<circle cx="50" cy="30" r="6" fill="#FFE58F" ' + I + '/>',
    waterbottle: S +
      '<rect x="40" y="10" width="20" height="12" rx="4" fill="#FF8CB8" ' + I + '/>' +
      '<rect x="32" y="22" width="36" height="68" rx="12" fill="#A9D9FA" ' + I + '/>' +
      '<rect x="32" y="46" width="36" height="16" fill="#FFFFFF" stroke="#514168" stroke-width="3"/>' +
      '<path d="M40 32v8M40 68v12" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity=".75"/>',
    juicebox: S +
      '<path d="M56 30l8-16 12-4" fill="none" stroke="#FF8CB8" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<rect x="28" y="30" width="44" height="58" rx="6" fill="#FFE58F" ' + I + '/>' +
      '<rect x="28" y="30" width="44" height="12" rx="4" fill="#FFB35C" ' + I + '/>' +
      '<circle cx="50" cy="62" r="12" fill="#FF9F9F" stroke="#514168" stroke-width="2.6"/>',
    ladle: S +
      '<path d="M24 18l38 42" stroke="#514168" stroke-width="11" stroke-linecap="round"/>' +
      '<path d="M24 18l38 42" stroke="#C7C1DA" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M42 66a22 20 0 0 0 44 0z" fill="#A9D9FA" ' + I + '/>',
    tongs: S +
      '<path d="M28 84L44 20q6-12 12 0l16 64" fill="none" stroke="#514168" stroke-width="10" stroke-linecap="round"/>' +
      '<path d="M28 84L44 20q6-12 12 0l16 64" fill="none" stroke="#C7C1DA" stroke-width="4.5" stroke-linecap="round"/>' +
      '<ellipse cx="26" cy="82" rx="9" ry="5" fill="#FF9F9F" ' + I + '/>' +
      '<ellipse cx="74" cy="82" rx="9" ry="5" fill="#FF9F9F" ' + I + '/>',
    ovenmitt: S +
      '<path d="M28 88V42q0-24 22-24t22 24v10l12-6q10-4 10 8q0 12-16 20l-6 14z" fill="#FF9F9F" ' + I + '/>' +
      '<path d="M28 76h44" stroke="#FFE58F" stroke-width="8"/>' +
      '<path d="M38 36l24 24M62 36L38 60" stroke="#FFFFFF" stroke-width="2.6" opacity=".6"/>',
    dustpan: S +
      '<path d="M50 14v28" stroke="#514168" stroke-width="11" stroke-linecap="round"/>' +
      '<path d="M50 14v28" stroke="#A7E8C6" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M20 42h60l10 44H10z" fill="#A9D9FA" ' + I + '/>' +
      '<path d="M12 82h76" stroke="#FF8CB8" stroke-width="6" stroke-linecap="round"/>',
    spraybottle: S +
      '<path d="M36 22h28l6 10H36z" fill="#A7E8C6" ' + I + '/>' +
      '<path d="M62 24l14 4M40 32l-10 12" stroke="#514168" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M34 42h32l8 42q2 8-8 8H34q-10 0-8-8z" fill="#A9D9FA" ' + I + '/>' +
      '<circle cx="50" cy="66" r="10" fill="#FFFFFF" stroke="#514168" stroke-width="2.4"/>',
    cookie: S +
      '<circle cx="50" cy="54" r="34" fill="#E8B87E" ' + I + '/>' +
      '<circle cx="38" cy="40" r="5" fill="#514168"/><circle cx="62" cy="44" r="4.5" fill="#514168"/>' +
      '<circle cx="48" cy="58" r="5.5" fill="#514168"/><circle cx="34" cy="64" r="4" fill="#514168"/>' +
      '<circle cx="64" cy="66" r="5" fill="#514168"/>',
    cupcake: S +
      '<path d="M28 54h44l-6 34H34z" fill="#A9D9FA" ' + I + '/>' +
      '<path d="M38 54l2 34M50 54v34M62 54l-2 34" stroke="#7FB7EE" stroke-width="3"/>' +
      '<path d="M22 54q0-24 28-24t28 24z" fill="#F8B9D5" ' + I + '/>' +
      '<circle cx="50" cy="24" r="8" fill="#FF7A7A" ' + I + '/>',
    donut: S +
      '<circle cx="50" cy="54" r="35" fill="#E8B87E" ' + I + '/>' +
      '<path d="M18 52q0-32 32-32t32 32q-6 10-14 0q-8 10-18 0q-8 10-18 0q-8 8-14 0z" fill="#F8B9D5" ' + I + '/>' +
      '<circle cx="50" cy="54" r="12" fill="#FFF9EF" ' + I + '/>' +
      '<path d="M32 34l6 4M60 32l4 6M46 28h6" stroke="#FFE58F" stroke-width="4" stroke-linecap="round"/>',
    carrot: S +
      '<path d="M58 28l-8-14M58 28l12-12M58 28l16 0" stroke="#A7E8C6" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M62 32L22 86q-8 6 0 0q10-8 50-38q14-14-10-16z" fill="#FFB35C" ' + I + '/>' +
      '<path d="M48 48l6 6M38 62l5 5" stroke="#514168" stroke-width="2.6" stroke-linecap="round" opacity=".5"/>',
    strawberry: S +
      '<path d="M32 34q18-16 36 0l-6 8-12-6-12 6z" fill="#A7E8C6" ' + I + '/>' +
      '<path d="M24 40q0-10 26-10t26 10q0 34-26 50q-26-16-26-50z" fill="#FF8CA0" ' + I + '/>' +
      '<circle cx="40" cy="48" r="2.6" fill="#FFE58F"/><circle cx="60" cy="48" r="2.6" fill="#FFE58F"/>' +
      '<circle cx="50" cy="58" r="2.6" fill="#FFE58F"/><circle cx="42" cy="68" r="2.6" fill="#FFE58F"/><circle cx="58" cy="68" r="2.6" fill="#FFE58F"/>',
    watermelon: S +
      '<path d="M12 44a38 38 0 0 0 76 0z" fill="#A7E8C6" ' + I + '/>' +
      '<path d="M20 44a30 30 0 0 0 60 0z" fill="#FF8CA0" ' + I + '/>' +
      '<circle cx="38" cy="54" r="2.8" fill="#514168"/><circle cx="50" cy="60" r="2.8" fill="#514168"/><circle cx="62" cy="54" r="2.8" fill="#514168"/>',
    // ---- Extended home, clothes, explorer & nature ----
    pajamas: S +
      '<path d="M26 22h48l16 20-12 10-10-10v48H54V66h-8v24H32V42L22 52 10 42z" fill="#A9D9FA" ' + I + '/>' +
      '<circle cx="40" cy="36" r="3" fill="#FFE58F"/><circle cx="60" cy="46" r="3" fill="#FFE58F"/>' +
      '<circle cx="40" cy="76" r="3" fill="#FFE58F"/><circle cx="62" cy="74" r="3" fill="#FFE58F"/>',
    raincoat: S +
      '<path d="M36 22q14-16 28 0l24 22-14 10-10-10v44H36V44L26 54 12 44z" fill="#FFE58F" ' + I + '/>' +
      '<path d="M50 28v60" stroke="#514168" stroke-width="3"/>' +
      '<circle cx="44" cy="46" r="3" fill="#514168"/><circle cx="44" cy="62" r="3" fill="#514168"/>',
    beanie: S +
      '<circle cx="50" cy="22" r="9" fill="#FFE58F" ' + I + '/>' +
      '<path d="M20 66V54a30 30 0 0 1 60 0v12z" fill="#FF8CB8" ' + I + '/>' +
      '<rect x="14" y="64" width="72" height="18" rx="9" fill="#DCC6F5" ' + I + '/>' +
      '<path d="M28 66v14M44 66v14M58 66v14M72 66v14" stroke="#514168" stroke-width="2.4" opacity=".45"/>',
    shorts: S +
      '<path d="M20 24h60v58H56L50 56l-6 26H20z" fill="#A9D9FA" ' + I + '/>' +
      '<rect x="20" y="24" width="60" height="12" rx="4" fill="#FFE58F" ' + I + '/>' +
      '<path d="M44 36l6 10 6-10M28 46q6 8 10 0M62 46q6 8 10 0" fill="none" stroke="#514168" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M22 72h18M60 72h18" stroke="#FFFFFF" stroke-width="3" stroke-dasharray="4 4" opacity=".8"/>',
    bracelet: S +
      '<circle cx="50" cy="54" r="28" fill="none" stroke="#514168" stroke-width="3.4"/>' +
      [[50, 26, '#FF9F9F'], [70, 34, '#FFE58F'], [78, 54, '#A7E8C6'], [70, 74, '#A9D9FA'], [50, 82, '#DCC6F5'], [30, 74, '#F8B9D5'], [22, 54, '#FFB35C'], [30, 34, '#A9D9FA']]
        .map(function (b) { return '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="8" fill="' + b[2] + '" stroke="#514168" stroke-width="2.6"/>'; }).join(''),
    mirror: S +
      '<rect x="44" y="62" width="12" height="28" rx="6" fill="#FF8CB8" ' + I + '/>' +
      '<ellipse cx="50" cy="38" rx="22" ry="26" fill="#FFE58F" ' + I + '/>' +
      '<ellipse cx="50" cy="38" rx="15" ry="19" fill="#D7EEFC" stroke="#514168" stroke-width="2.4"/>' +
      '<path d="M40 30l8-8M42 42l14-14" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>',
    bandaid: S +
      '<g transform="rotate(-38 50 54)">' +
      '<rect x="12" y="38" width="76" height="32" rx="14" fill="#F2D2A9" ' + I + '/>' +
      '<rect x="38" y="38" width="24" height="32" fill="#FFF4D6" stroke="#514168" stroke-width="2.6"/>' +
      '<circle cx="24" cy="48" r="2.2" fill="#B87A4A"/><circle cx="24" cy="60" r="2.2" fill="#B87A4A"/>' +
      '<circle cx="76" cy="48" r="2.2" fill="#B87A4A"/><circle cx="76" cy="60" r="2.2" fill="#B87A4A"/></g>',
    lamp: S +
      '<path d="M30 88h40M50 56v32" stroke="#514168" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M30 18h40l12 36H18z" fill="#FFE58F" ' + I + '/>' +
      '<ellipse cx="50" cy="86" rx="18" ry="6" fill="#FF8CB8" ' + I + '/>',
    pictureframe: S +
      '<rect x="14" y="18" width="72" height="68" rx="8" fill="#D9A066" ' + I + '/>' +
      '<rect x="24" y="28" width="52" height="48" rx="3" fill="#D7EEFC" stroke="#514168" stroke-width="2.6"/>' +
      '<circle cx="38" cy="42" r="7" fill="#FFE58F"/>' +
      '<path d="M24 72l18-18 14 14 10-10 10 14z" fill="#A7E8C6" stroke="#514168" stroke-width="2.2"/>',
    plant: S +
      '<path d="M50 54C30 48 24 26 42 20c8 12 8 24 8 34z" fill="#A7E8C6" ' + I + '/>' +
      '<path d="M50 54c20-6 26-28 8-34c-8 12-8 24-8 34z" fill="#7ED4A8" ' + I + '/>' +
      '<rect x="26" y="54" width="48" height="10" rx="4" fill="#FFB35C" ' + I + '/>' +
      '<path d="M30 64h40l-6 26H36z" fill="#FF9F9F" ' + I + '/>',
    controller: S +
      '<path d="M28 34h44q20 0 20 26q0 22-14 22q-10 0-16-14H38q-6 14-16 14Q8 82 8 60q0-26 20-26z" fill="#DCC6F5" ' + I + '/>' +
      '<path d="M24 52h16M32 44v16" stroke="#514168" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="64" cy="50" r="4.5" fill="#FF8CB8"/><circle cx="74" cy="56" r="4.5" fill="#A7E8C6"/>' +
      '<circle cx="64" cy="62" r="4.5" fill="#FFE58F"/>',
    map: S +
      '<path d="M12 24l24-8 28 8 24-8v58l-24 8-28-8-24 8z" fill="#FFF4D6" ' + I + '/>' +
      '<path d="M36 16v58M64 24v58" stroke="#D9A066" stroke-width="2.6"/>' +
      '<path d="M24 62q18-26 42-10" fill="none" stroke="#FF8CB8" stroke-width="4" stroke-dasharray="5 5" stroke-linecap="round"/>' +
      '<path d="M62 42l12 12M74 42L62 54" stroke="#514168" stroke-width="4.5" stroke-linecap="round"/>',
    acorn: S +
      '<path d="M50 18v-8" stroke="#514168" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M28 42q22 48 44 0z" fill="#D9A066" ' + I + '/>' +
      '<path d="M22 42q28-24 56 0z" fill="#B87A4A" ' + I + '/>' +
      '<path d="M32 38l8-8M48 40l8-10M64 38l4-6" stroke="#514168" stroke-width="2" opacity=".4"/>',
    pinecone: S +
      '<path d="M50 14q24 14 24 44q0 28-24 32q-24-4-24-32q0-30 24-44z" fill="#B87A4A" ' + I + '/>' +
      '<path d="M34 36q16 14 32 0M28 52q22 18 44 0M32 70q18 14 36 0" fill="none" stroke="#514168" stroke-width="3" stroke-linecap="round"/>',
    // ---- Researched classic, STEM, fidget & craft staples ----
    jenga: S +
      '<rect x="26" y="76" width="48" height="12" rx="3" fill="#F2D2A9" ' + I + '/>' +
      '<rect x="30" y="64" width="13" height="12" rx="2" fill="#E8B87E" ' + I + '/><rect x="43" y="64" width="14" height="12" rx="2" fill="#E8B87E" ' + I + '/><rect x="57" y="64" width="13" height="12" rx="2" fill="#E8B87E" ' + I + '/>' +
      '<rect x="26" y="52" width="48" height="12" rx="3" fill="#F2D2A9" ' + I + '/>' +
      '<rect x="34" y="40" width="48" height="12" rx="3" fill="#FFE58F" ' + I + '/>' +
      '<rect x="30" y="28" width="13" height="12" rx="2" fill="#E8B87E" ' + I + '/><rect x="43" y="28" width="14" height="12" rx="2" fill="#E8B87E" ' + I + '/><rect x="57" y="28" width="13" height="12" rx="2" fill="#E8B87E" ' + I + '/>' +
      '<rect x="26" y="16" width="48" height="12" rx="3" fill="#F2D2A9" ' + I + '/>',
    tangram: S +
      '<polygon points="16,20 84,20 50,54" fill="#FF9F9F" ' + I + '/>' +
      '<polygon points="16,20 50,54 16,88" fill="#A9D9FA" ' + I + '/>' +
      '<polygon points="16,88 33,71 50,88" fill="#FFE58F" ' + I + '/>' +
      '<polygon points="33,71 50,54 67,71 50,88" fill="#A7E8C6" ' + I + '/>' +
      '<polygon points="50,54 67,37 84,54 67,71" fill="#DCC6F5" ' + I + '/>' +
      '<polygon points="84,20 84,54 67,37" fill="#FFB35C" ' + I + '/>' +
      '<polygon points="84,54 84,88 50,88" fill="#F8B9D5" ' + I + '/>',
    microscope: S +
      '<rect x="24" y="78" width="52" height="12" rx="5" fill="#514168" ' + I + '/>' +
      '<path d="M62 78c18-10 18-42-2-48" fill="none" stroke="#514168" stroke-width="10" stroke-linecap="round"/>' +
      '<path d="M62 78c18-10 18-42-2-48" fill="none" stroke="#C7C1DA" stroke-width="4.5" stroke-linecap="round"/>' +
      '<rect x="30" y="60" width="32" height="7" rx="3" fill="#FFE58F" ' + I + '/>' +
      '<g transform="rotate(25 46 38)"><rect x="38" y="14" width="16" height="40" rx="5" fill="#A9D9FA" ' + I + '/></g>',
    gears: S +
      '<circle cx="38" cy="60" r="20" fill="#FFE58F" ' + I + '/><circle cx="38" cy="60" r="7" fill="#FFF9EF" stroke="#514168" stroke-width="3"/>' +
      '<circle cx="68" cy="36" r="15" fill="#A9D9FA" ' + I + '/><circle cx="68" cy="36" r="5.5" fill="#FFF9EF" stroke="#514168" stroke-width="2.6"/>' +
      '<path d="M38 35v8M38 77v8M13 60h8M55 60h8M20 42l6 6M50 72l6 6M56 42l-6 6M26 72l-6 6" stroke="#514168" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M68 17v6M68 49v6M49 36h6M81 36h6" stroke="#514168" stroke-width="4" stroke-linecap="round"/>',
    tangle: S +
      '<path d="M22 64c0-26 24-26 24 0s24 26 24 0s-14-36-32-24S18 76 40 78s38-18 38-36" fill="none" stroke="#514168" stroke-width="16" stroke-linecap="round"/>' +
      '<path d="M22 64c0-26 24-26 24 0" fill="none" stroke="#FF8CB8" stroke-width="9" stroke-linecap="round"/>' +
      '<path d="M46 64c0 26 24 26 24 0" fill="none" stroke="#A9D9FA" stroke-width="9" stroke-linecap="round"/>' +
      '<path d="M70 64c0-18-14-36-32-24" fill="none" stroke="#FFE58F" stroke-width="9" stroke-linecap="round"/>' +
      '<path d="M38 40C20 52 18 76 40 78" fill="none" stroke="#A7E8C6" stroke-width="9" stroke-linecap="round"/>',
    infinitycube: S +
      '<rect x="18" y="24" width="28" height="28" rx="6" fill="#A9D9FA" ' + I + '/>' +
      '<rect x="54" y="24" width="28" height="28" rx="6" fill="#FF8CB8" ' + I + '/>' +
      '<rect x="18" y="58" width="28" height="28" rx="6" fill="#FFE58F" ' + I + '/>' +
      '<rect x="54" y="58" width="28" height="28" rx="6" fill="#A7E8C6" ' + I + '/>' +
      '<path d="M46 38h8M46 72h8M32 52v6M68 52v6" stroke="#514168" stroke-width="5" stroke-linecap="round"/>',
    squishy: S +
      '<path d="M20 72c-4-26 10-46 30-46s34 20 30 46c-4 14-14 16-30 16S24 86 20 72z" fill="#F8B9D5" ' + I + '/>' +
      '<circle cx="40" cy="54" r="3.4" fill="#514168"/><circle cx="60" cy="54" r="3.4" fill="#514168"/>' +
      '<path d="M44 62q6 6 12 0" fill="none" stroke="#514168" stroke-width="3" stroke-linecap="round"/>' +
      '<ellipse cx="32" cy="60" rx="5" ry="3" fill="#FF8CB8" opacity=".6"/><ellipse cx="68" cy="60" rx="5" ry="3" fill="#FF8CB8" opacity=".6"/>',
    hopperball: S +
      '<path d="M36 28q0-14 14-14t14 14" fill="none" stroke="#514168" stroke-width="9" stroke-linecap="round"/>' +
      '<path d="M36 28q0-14 14-14t14 14" fill="none" stroke="#FFE58F" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="50" cy="58" r="30" fill="#FF8CB8" ' + I + '/>' +
      '<circle cx="38" cy="46" r="6" fill="#FFFFFF" opacity=".65"/>',
    pogostick: S +
      '<rect x="30" y="14" width="40" height="8" rx="4" fill="#FF8CB8" ' + I + '/>' +
      '<rect x="45" y="22" width="10" height="60" rx="4" fill="#A9D9FA" ' + I + '/>' +
      '<rect x="30" y="64" width="40" height="8" rx="4" fill="#FFE58F" ' + I + '/>' +
      '<path d="M44 74h12M44 79h12M44 84h12M46 89h8" stroke="#514168" stroke-width="4" stroke-linecap="round"/>',
    boomerang: S +
      '<path d="M22 22c6 26 24 44 56 50c8 2 12 10 4 14c-38-4-62-28-72-60c-2-8 10-12 12-4z" fill="#FFB35C" ' + I + '/>' +
      '<path d="M24 38l10-6M42 60l10-6M62 74l8-8" stroke="#FFE58F" stroke-width="5" stroke-linecap="round"/>',
    paperbag: S +
      '<path d="M22 24l6-6 8 6 8-6 8 6 8-6 8 6 6-6v68H22z" fill="#E8B87E" ' + I + '/>' +
      '<path d="M62 24l6-6 6 6v68H62z" fill="#D9A066"/>' +
      '<path d="M22 24l6-6 8 6 8-6 8 6 8-6 8 6 6-6v68H22z" fill="none" ' + I + '/>' +
      '<path d="M22 42h52M34 58h24" stroke="#B87A4A" stroke-width="2.8" stroke-linecap="round" opacity=".65"/>' +
      '<path d="M36 42c0-10 28-10 28 0" fill="none" stroke="#B87A4A" stroke-width="3" stroke-linecap="round" opacity=".4"/>',
    shoebox: S +
      '<rect x="14" y="42" width="72" height="44" rx="5" fill="#A9D9FA" ' + I + '/>' +
      '<rect x="10" y="30" width="80" height="16" rx="4" fill="#7FB7EE" ' + I + '/>' +
      '<rect x="36" y="54" width="28" height="14" rx="3" fill="#FFFFFF" stroke="#514168" stroke-width="2.6"/>',
    easel: S +
      '<path d="M50 12L24 90M50 12l26 78M50 12v72" stroke="#D9A066" stroke-width="7" stroke-linecap="round"/>' +
      '<rect x="20" y="24" width="60" height="44" rx="5" fill="#FFFFFF" ' + I + '/>' +
      '<circle cx="40" cy="42" r="9" fill="#FF9F9F"/><path d="M26 62l18-16 14 10 12-8 4 14z" fill="#A7E8C6"/>' +
      '<rect x="14" y="66" width="72" height="7" rx="3" fill="#B87A4A" ' + I + '/>',
    chalkboard: S +
      '<rect x="12" y="20" width="76" height="58" rx="8" fill="#D9A066" ' + I + '/>' +
      '<rect x="20" y="28" width="60" height="42" rx="4" fill="#3D5A4C" stroke="#514168" stroke-width="2.6"/>' +
      '<path d="M30 42h24M30 54h34" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round" opacity=".85"/>' +
      '<rect x="52" y="70" width="16" height="6" rx="2" fill="#FFE58F" stroke="#514168" stroke-width="2"/>',
    whiteboard: S +
      '<rect x="12" y="20" width="76" height="58" rx="8" fill="#C7C1DA" ' + I + '/>' +
      '<rect x="20" y="28" width="60" height="42" rx="4" fill="#FFFFFF" stroke="#514168" stroke-width="2.6"/>' +
      '<path d="M30 42q10-8 20 0t20 0" fill="none" stroke="#FF8CB8" stroke-width="3.6" stroke-linecap="round"/>' +
      '<path d="M32 56h26" stroke="#A9D9FA" stroke-width="4" stroke-linecap="round"/>' +
      '<rect x="28" y="70" width="18" height="6" rx="2" fill="#7FB7EE" stroke="#514168" stroke-width="2"/>',
    bowtie: S +
      '<path d="M50 54L16 32v44zM50 54l34-22v44z" fill="#FF8CB8" ' + I + '/>' +
      '<rect x="40" y="42" width="20" height="24" rx="6" fill="#FFE58F" ' + I + '/>',
    piratehat: S +
      '<path d="M12 68c16-34 60-34 76 0c-14 14-62 14-76 0z" fill="#514168" ' + I + '/>' +
      '<path d="M18 66c18-24 46-24 64 0" fill="none" stroke="#FFE58F" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M50 40l4 8 8 1-6 5 2 8-8-4-8 4 2-8-6-5 8-1z" fill="#FFFFFF"/>',
    // ---- Researched kitchen, dining, appliances & play food ----
    fork: S +
      '<g transform="rotate(28 50 50)">' +
      '<path d="M44 46v42q0 6 6 6t6-6V46" fill="#C7C1DA" ' + I + '/>' +
      '<path d="M34 12v24q0 12 16 12t16-12V12" fill="none" stroke="#514168" stroke-width="11" stroke-linecap="round"/>' +
      '<path d="M34 12v24q0 12 16 12t16-12V12" fill="none" stroke="#C7C1DA" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M44 12v24M56 12v24" stroke="#514168" stroke-width="4" stroke-linecap="round"/></g>',
    toaster: S +
      '<rect x="24" y="18" width="22" height="18" rx="6" fill="#F2D2A9" ' + I + '/>' +
      '<rect x="54" y="18" width="22" height="18" rx="6" fill="#F2D2A9" ' + I + '/>' +
      '<rect x="14" y="34" width="72" height="52" rx="14" fill="#A9D9FA" ' + I + '/>' +
      '<rect x="74" y="50" width="16" height="8" rx="4" fill="#FFE58F" ' + I + '/>' +
      '<path d="M24 72h40" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity=".65"/>',
    microwave: S +
      '<rect x="10" y="24" width="80" height="58" rx="8" fill="#FFFFFF" ' + I + '/>' +
      '<rect x="18" y="34" width="46" height="38" rx="5" fill="#D7EEFC" stroke="#514168" stroke-width="3"/>' +
      '<circle cx="76" cy="42" r="5" fill="#FF8CB8" stroke="#514168" stroke-width="2.2"/>' +
      '<circle cx="76" cy="58" r="5" fill="#FFE58F" stroke="#514168" stroke-width="2.2"/>' +
      '<path d="M30 56h22" stroke="#514168" stroke-width="3" stroke-linecap="round" opacity=".35"/>',
    dishsoap: S +
      '<rect x="40" y="12" width="20" height="10" rx="4" fill="#FFE58F" ' + I + '/>' +
      '<path d="M44 22h12l16 20v44q0 6-6 6H34q-6 0-6-6V42z" fill="#A7E8C6" ' + I + '/>' +
      '<circle cx="50" cy="60" r="12" fill="#FFFFFF" stroke="#514168" stroke-width="2.4"/>' +
      '<circle cx="28" cy="24" r="6" fill="#D7EEFC" stroke="#89C4E8" stroke-width="2"/>' +
      '<circle cx="70" cy="20" r="4.5" fill="#D7EEFC" stroke="#89C4E8" stroke-width="2"/>',
    teacup: S +
      '<ellipse cx="50" cy="78" rx="36" ry="9" fill="#FFFFFF" ' + I + '/>' +
      '<path d="M72 44h6q10 0 10 10t-10 10h-6" fill="none" stroke="#514168" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M26 38h48v18q0 20-24 20T26 56z" fill="#F8B9D5" ' + I + '/>' +
      '<path d="M40 24q4-6 0-12M58 24q4-6 0-12" fill="none" stroke="#C7C1DA" stroke-width="3.4" stroke-linecap="round"/>',
    saltshaker: S +
      '<path d="M34 26q16-16 32 0z" fill="#C7C1DA" ' + I + '/>' +
      '<path d="M32 28h36l8 56q0 6-6 6H30q-6 0-6-6z" fill="#FFFFFF" ' + I + '/>' +
      '<path d="M30 62h40v22H30z" fill="#E8F6FF"/>' +
      '<circle cx="44" cy="21" r="2" fill="#514168"/><circle cx="50" cy="19" r="2" fill="#514168"/><circle cx="56" cy="21" r="2" fill="#514168"/>',
    eggcup: S +
      '<ellipse cx="50" cy="34" rx="18" ry="22" fill="#FFFFFF" ' + I + '/>' +
      '<path d="M28 48h44l-14 26h14v14H28V74h14z" fill="#FFE58F" ' + I + '/>',
    icecubetray: S +
      '<rect x="12" y="28" width="76" height="48" rx="8" fill="#A9D9FA" ' + I + '/>' +
      [[20, 36], [42, 36], [64, 36], [20, 56], [42, 56], [64, 56]]
        .map(function (p) { return '<rect x="' + p[0] + '" y="' + p[1] + '" width="16" height="14" rx="3" fill="#E8F6FF" stroke="#514168" stroke-width="2.4"/>'; }).join(''),
    tupperware: S +
      '<rect x="16" y="40" width="68" height="44" rx="9" fill="#E8F6FF" ' + I + '/>' +
      '<rect x="12" y="30" width="76" height="14" rx="6" fill="#A7E8C6" ' + I + '/>' +
      '<rect x="26" y="54" width="48" height="18" rx="4" fill="#FFFFFF" opacity=".7"/>',
    bread: S +
      '<path d="M24 44q-12-10-4-22q12-10 30-10t30 10q8 12-4 22v42H24z" fill="#FFF4D6" ' + I + '/>' +
      '<path d="M24 44q-12-10-4-22q12-10 30-10t30 10q8 12-4 22v42H24z" fill="none" stroke="#B87A4A" stroke-width="6"/>' +
      '<path d="M24 44q-12-10-4-22q12-10 30-10t30 10q8 12-4 22v42H24z" fill="none" ' + I + '/>',
    sandwich: S +
      '<polygon points="14,76 86,76 50,22" fill="#FFF4D6" ' + I + '/>' +
      '<path d="M22 68h56" stroke="#A7E8C6" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M26 60h48" stroke="#FF9F9F" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M30 52h40" stroke="#FFE58F" stroke-width="5" stroke-linecap="round"/>',
    cheese: S +
      '<polygon points="14,78 86,78 86,38 14,56" fill="#FFE58F" ' + I + '/>' +
      '<polygon points="14,56 86,38 56,22" fill="#FFF4D6" ' + I + '/>' +
      '<circle cx="38" cy="68" r="6" fill="#F2B640"/><circle cx="64" cy="58" r="7" fill="#F2B640"/><circle cx="74" cy="72" r="4" fill="#F2B640"/>',
    pizza: S +
      '<path d="M16 24q34-14 68 0L50 90z" fill="#FFE58F" ' + I + '/>' +
      '<path d="M16 24q34-14 68 0" fill="none" stroke="#D9A066" stroke-width="11" stroke-linecap="round"/>' +
      '<circle cx="44" cy="44" r="6" fill="#FF7A7A" stroke="#514168" stroke-width="2"/>' +
      '<circle cx="60" cy="48" r="6" fill="#FF7A7A" stroke="#514168" stroke-width="2"/>' +
      '<circle cx="50" cy="64" r="5.5" fill="#FF7A7A" stroke="#514168" stroke-width="2"/>',
    grapes: S +
      '<path d="M50 24V12M50 18l14-6" stroke="#A7E8C6" stroke-width="6" stroke-linecap="round"/>' +
      [[34, 38], [50, 38], [66, 38], [42, 54], [58, 54], [36, 70], [50, 70], [64, 70], [50, 84]]
        .map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="10" fill="#DCC6F5" stroke="#514168" stroke-width="3"/>'; }).join(''),
    pear: S +
      '<path d="M50 22V10" stroke="#B87A4A" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M50 18q12-8 18 2q-8 8-18-2z" fill="#A7E8C6" stroke="#514168" stroke-width="2.4"/>' +
      '<path d="M50 22c14 0 14 20 22 36c10 20-4 34-22 34s-32-14-22-34c8-16 8-36 22-36z" fill="#D6F57F" ' + I + '/>',
    lemon: S +
      '<ellipse cx="50" cy="54" rx="34" ry="24" transform="rotate(-22 50 54)" fill="#FFE58F" ' + I + '/>' +
      '<circle cx="19" cy="66" r="6" fill="#FFE58F" ' + I + '/>' +
      '<circle cx="81" cy="42" r="6" fill="#FFE58F" ' + I + '/>' +
      '<path d="M36 42q14-8 26-2" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity=".7"/>',
    // ---- Researched classroom, desk & art supplies ----
    stapler: S +
      '<rect x="14" y="68" width="72" height="14" rx="6" fill="#514168" ' + I + '/>' +
      '<rect x="26" y="64" width="44" height="5" rx="2" fill="#C7C1DA"/>' +
      '<path d="M18 68L68 30q12-8 18 4l-2 10-58 24z" fill="#FF8CB8" ' + I + '/>' +
      '<path d="M34 52l30-20" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity=".6"/>',
    holepunch: S +
      '<path d="M22 44l56-22 6 14-56 22z" fill="#A9D9FA" ' + I + '/>' +
      '<path d="M18 60l60 22-4 10-60-22z" fill="#7FB7EE" ' + I + '/>' +
      '<circle cx="24" cy="54" r="9" fill="#514168"/>',
    protractor: S +
      '<path d="M12 72a38 38 0 0 1 76 0z" fill="#E8F6FF" ' + I + '/>' +
      '<path d="M30 72a20 20 0 0 1 40 0z" fill="#FFF9EF" stroke="#514168" stroke-width="3"/>' +
      '<path d="M50 34v10M28 46l6 8M72 46l-6 8" stroke="#514168" stroke-width="3" stroke-linecap="round"/>',
    sharpener: S +
      '<rect x="22" y="24" width="56" height="58" rx="16" fill="#A7E8C6" ' + I + '/>' +
      '<rect x="32" y="38" width="36" height="28" rx="6" fill="#D8F5E6" stroke="#514168" stroke-width="2.6"/>' +
      '<circle cx="50" cy="52" r="9" fill="#514168"/>' +
      '<path d="M32 32h18" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity=".7"/>' +
      '<rect x="44" y="66" width="12" height="8" rx="3" fill="#FFE58F" stroke="#514168" stroke-width="2.2"/>',
    binder: S +
      '<rect x="20" y="14" width="60" height="76" rx="8" fill="#A9D9FA" ' + I + '/>' +
      '<rect x="20" y="14" width="16" height="76" rx="6" fill="#7FB7EE" ' + I + '/>' +
      '<circle cx="28" cy="34" r="4" fill="#FFFFFF" stroke="#514168" stroke-width="2"/>' +
      '<circle cx="28" cy="52" r="4" fill="#FFFFFF" stroke="#514168" stroke-width="2"/>' +
      '<circle cx="28" cy="70" r="4" fill="#FFFFFF" stroke="#514168" stroke-width="2"/>' +
      '<rect x="44" y="28" width="28" height="14" rx="3" fill="#FFFFFF" stroke="#514168" stroke-width="2.2"/>',
    binderclip: S +
      '<path d="M38 40L28 16q-2-6 4-6h6M62 40l10-24q2-6-4-6h-6" fill="none" stroke="#514168" stroke-width="4.5" stroke-linecap="round"/>' +
      '<polygon points="22,82 78,82 68,40 32,40" fill="#514168" ' + I + '/>' +
      '<path d="M30 74h40" stroke="#A9D9FA" stroke-width="5" stroke-linecap="round"/>',
    sequins: S +
      [[30, 34, '#FF8CB8'], [62, 28, '#FFE58F'], [72, 58, '#A9D9FA'], [34, 68, '#A7E8C6'], [52, 50, '#DCC6F5']]
        .map(function (s) { return '<circle cx="' + s[0] + '" cy="' + s[1] + '" r="11" fill="' + s[2] + '" stroke="#514168" stroke-width="2.8"/><circle cx="' + s[0] + '" cy="' + s[1] + '" r="2.8" fill="#FFFFFF"/>'; }).join(''),
    wipes: S +
      '<path d="M40 32q-6-18 14-14q12 2 6 14" fill="#FFFFFF" ' + I + '/>' +
      '<rect x="14" y="34" width="72" height="50" rx="14" fill="#A9D9FA" ' + I + '/>' +
      '<rect x="30" y="34" width="40" height="12" rx="6" fill="#FFFFFF" stroke="#514168" stroke-width="2.6"/>',
    paintjar: S +
      '<rect x="28" y="16" width="44" height="16" rx="5" fill="#514168" ' + I + '/>' +
      '<rect x="22" y="32" width="56" height="58" rx="12" fill="#FFFFFF" ' + I + '/>' +
      '<rect x="22" y="48" width="56" height="42" rx="10" fill="#FF8CB8" stroke="#514168" stroke-width="3"/>',
    pastel: S +
      '<rect x="16" y="24" width="16" height="62" rx="4" fill="#FF9F9F" ' + I + '/>' +
      '<rect x="34" y="20" width="16" height="66" rx="4" fill="#FFE58F" ' + I + '/>' +
      '<rect x="52" y="26" width="16" height="60" rx="4" fill="#A7E8C6" ' + I + '/>' +
      '<rect x="70" y="22" width="16" height="64" rx="4" fill="#A9D9FA" ' + I + '/>',
    caddy: S +
      '<rect x="34" y="18" width="10" height="28" rx="3" fill="#FF8CB8" ' + I + '/>' +
      '<rect x="56" y="22" width="10" height="24" rx="3" fill="#FFE58F" ' + I + '/>' +
      '<path d="M14 44h72l-6 42H20z" fill="#A9D9FA" ' + I + '/>' +
      '<rect x="44" y="34" width="12" height="14" rx="4" fill="#7FB7EE" ' + I + '/>',
    // ---- Researched home, furniture, laundry, bath & clothing ----
    bed: S +
      '<rect x="14" y="28" width="12" height="58" rx="4" fill="#D9A066" ' + I + '/>' +
      '<rect x="78" y="48" width="10" height="38" rx="4" fill="#D9A066" ' + I + '/>' +
      '<rect x="24" y="42" width="22" height="14" rx="6" fill="#FFFFFF" ' + I + '/>' +
      '<rect x="24" y="52" width="56" height="24" rx="6" fill="#A9D9FA" ' + I + '/>' +
      '<rect x="24" y="68" width="56" height="12" rx="3" fill="#F2D2A9" ' + I + '/>',
    sofa: S +
      '<rect x="16" y="28" width="68" height="36" rx="12" fill="#F8B9D5" ' + I + '/>' +
      '<rect x="8" y="46" width="16" height="34" rx="7" fill="#FF8CB8" ' + I + '/>' +
      '<rect x="76" y="46" width="16" height="34" rx="7" fill="#FF8CB8" ' + I + '/>' +
      '<rect x="22" y="56" width="56" height="22" rx="6" fill="#FFE58F" ' + I + '/>' +
      '<path d="M22 78v10M78 78v10" stroke="#514168" stroke-width="5" stroke-linecap="round"/>',
    chair: S +
      '<rect x="26" y="14" width="48" height="38" rx="8" fill="#D9A066" ' + I + '/>' +
      '<rect x="22" y="52" width="56" height="12" rx="5" fill="#E8B87E" ' + I + '/>' +
      '<path d="M28 64v26M72 64v26" stroke="#514168" stroke-width="6" stroke-linecap="round"/>',
    bookshelf: S +
      '<rect x="18" y="14" width="64" height="76" rx="6" fill="#D9A066" ' + I + '/>' +
      '<rect x="26" y="22" width="48" height="28" rx="2" fill="#FFF9EF" stroke="#514168" stroke-width="2.4"/>' +
      '<rect x="26" y="56" width="48" height="26" rx="2" fill="#FFF9EF" stroke="#514168" stroke-width="2.4"/>' +
      '<rect x="30" y="26" width="10" height="24" fill="#FF9F9F" stroke="#514168" stroke-width="2"/>' +
      '<rect x="40" y="29" width="10" height="21" fill="#A9D9FA" stroke="#514168" stroke-width="2"/>' +
      '<rect x="52" y="24" width="12" height="26" fill="#A7E8C6" stroke="#514168" stroke-width="2"/>' +
      '<rect x="36" y="60" width="12" height="22" fill="#FFE58F" stroke="#514168" stroke-width="2"/>' +
      '<rect x="50" y="62" width="14" height="20" fill="#DCC6F5" stroke="#514168" stroke-width="2"/>',
    rug: S +
      '<ellipse cx="50" cy="54" rx="43" ry="29" fill="#DCC6F5" ' + I + '/>' +
      '<ellipse cx="50" cy="54" rx="32" ry="21" fill="#F8B9D5" stroke="#FFFFFF" stroke-width="3.2" stroke-dasharray="5 5"/>' +
      '<ellipse cx="50" cy="54" rx="20" ry="13" fill="#FFF9EF" stroke="#E5D5F7" stroke-width="2.4"/>' +
      '<circle cx="50" cy="54" r="5" fill="#FFE58F" stroke="#514168" stroke-width="2"/>',
    curtain: S +
      '<path d="M10 18h80" stroke="#514168" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M16 18h28q-6 34-18 70H16z" fill="#A9D9FA" ' + I + '/>' +
      '<path d="M56 18h28v70H74q-12-36-18-70z" fill="#A9D9FA" ' + I + '/>' +
      '<path d="M16 58h18M66 58h18" stroke="#FFE58F" stroke-width="5" stroke-linecap="round"/>',
    vase: S +
      '<path d="M40 34q0-14 10-14t10 14" fill="none" stroke="#A7E8C6" stroke-width="5"/>' +
      '<circle cx="50" cy="18" r="7" fill="#FF8CB8" stroke="#514168" stroke-width="2.4"/>' +
      '<path d="M38 34h24l-4 12q18 14 10 40H32q-8-26 10-40z" fill="#A9D9FA" ' + I + '/>',
    trashcan: S +
      '<rect x="20" y="24" width="60" height="10" rx="4" fill="#A7E8C6" ' + I + '/>' +
      '<path d="M24 34h52l-6 54H30z" fill="#C7C1DA" ' + I + '/>' +
      '<path d="M40 44v34M50 44v34M60 44v34" stroke="#514168" stroke-width="3" stroke-linecap="round" opacity=".4"/>',
    hamper: S +
      '<path d="M20 34h60l-8 54H28z" fill="#F8B9D5" ' + I + '/>' +
      '<rect x="18" y="26" width="64" height="12" rx="6" fill="#FF8CB8" ' + I + '/>' +
      '<rect x="38" y="42" width="24" height="7" rx="3.5" fill="#FFFFFF" stroke="#514168" stroke-width="2.2"/>',
    mop: S +
      '<path d="M50 10v52" stroke="#D9A066" stroke-width="7" stroke-linecap="round"/>' +
      '<rect x="34" y="58" width="32" height="10" rx="4" fill="#FF8CB8" ' + I + '/>' +
      '<path d="M26 68h48l8 22H18z" fill="#A9D9FA" ' + I + '/>' +
      '<path d="M34 68v22M46 68v22M58 68v22M70 68v22" stroke="#FFFFFF" stroke-width="2.6"/>',
    detergent: S +
      '<rect x="46" y="10" width="20" height="12" rx="4" fill="#FF8CB8" ' + I + '/>' +
      '<path d="M26 30q0-10 12-10h30q10 0 10 10v54q0 6-6 6H32q-6 0-6-6z" fill="#A9D9FA" ' + I + '/>' +
      '<rect x="34" y="40" width="12" height="24" rx="6" fill="#FFF9EF" stroke="#514168" stroke-width="3"/>',
    hairdryer: S +
      '<path d="M34 52l-6 36 14 2 8-36z" fill="#FF8CB8" ' + I + '/>' +
      '<path d="M18 30h46l18-8v38l-18-8H18q-8 0-8-11t8-11z" fill="#DCC6F5" ' + I + '/>' +
      '<circle cx="28" cy="41" r="6" fill="#FFFFFF" opacity=".65"/>',
    bathtub: S +
      '<path d="M20 48V24q0-10 12-10" fill="none" stroke="#C7C1DA" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M12 48h76v18q0 18-20 18H32q-20 0-20-18z" fill="#FFFFFF" ' + I + '/>' +
      '<circle cx="42" cy="42" r="8" fill="#D7EEFC" stroke="#89C4E8" stroke-width="2.4"/>' +
      '<circle cx="58" cy="40" r="10" fill="#D7EEFC" stroke="#89C4E8" stroke-width="2.4"/>' +
      '<path d="M28 84l-4 8M72 84l4 8" stroke="#514168" stroke-width="5" stroke-linecap="round"/>',
    bathmat: S +
      '<rect x="12" y="26" width="76" height="54" rx="14" fill="#A7E8C6" ' + I + '/>' +
      '<rect x="20" y="34" width="60" height="38" rx="9" fill="#D8F5E6" stroke="#FFFFFF" stroke-width="3.2" stroke-dasharray="6 5"/>' +
      '<ellipse cx="38" cy="53" rx="6" ry="9" fill="#A7E8C6"/><ellipse cx="62" cy="53" rx="6" ry="9" fill="#A7E8C6"/>',
    alarmclock: S +
      '<circle cx="26" cy="24" r="11" fill="#FFE58F" ' + I + '/>' +
      '<circle cx="74" cy="24" r="11" fill="#FFE58F" ' + I + '/>' +
      '<path d="M30 82l-8 8M70 82l8 8" stroke="#514168" stroke-width="6" stroke-linecap="round"/>' +
      '<circle cx="50" cy="54" r="30" fill="#FF9F9F" ' + I + '/>' +
      '<circle cx="50" cy="54" r="22" fill="#FFFFFF" stroke="#514168" stroke-width="3"/>' +
      '<path d="M50 54V38M50 54l12 8" stroke="#514168" stroke-width="4" stroke-linecap="round"/>',
    tablet: S +
      '<rect x="18" y="14" width="64" height="76" rx="12" fill="#514168" ' + I + '/>' +
      '<rect x="25" y="22" width="50" height="56" rx="5" fill="#A9D9FA"/>' +
      '<circle cx="50" cy="84" r="3.5" fill="#FFFFFF"/>' +
      '<rect x="32" y="32" width="14" height="14" rx="4" fill="#FFE58F"/><rect x="52" y="32" width="14" height="14" rx="4" fill="#FF8CB8"/>' +
      '<rect x="32" y="52" width="34" height="14" rx="4" fill="#A7E8C6"/>',
    necklace: S +
      '<path d="M22 22c0 54 56 54 56 0" fill="none" stroke="#514168" stroke-width="3.6"/>' +
      '<circle cx="50" cy="64" r="10" fill="#FF8CB8" ' + I + '/>' +
      '<circle cx="34" cy="58" r="6.5" fill="#FFE58F" stroke="#514168" stroke-width="2.4"/>' +
      '<circle cx="66" cy="58" r="6.5" fill="#FFE58F" stroke="#514168" stroke-width="2.4"/>' +
      '<circle cx="26" cy="44" r="5.5" fill="#A9D9FA" stroke="#514168" stroke-width="2.4"/>' +
      '<circle cx="74" cy="44" r="5.5" fill="#A9D9FA" stroke="#514168" stroke-width="2.4"/>',
    purse: S +
      '<path d="M34 40V28a16 16 0 0 1 32 0v12" fill="none" stroke="#514168" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M18 40h64l-6 44q-2 6-8 6H32q-6 0-8-6z" fill="#F8B9D5" ' + I + '/>' +
      '<circle cx="50" cy="56" r="6" fill="#FFE58F" stroke="#514168" stroke-width="2.4"/>',
    dress: S +
      '<path d="M34 18h32l-4 24L84 86q-34 8-68 0l22-44z" fill="#DCC6F5" ' + I + '/>' +
      '<path d="M38 42h24" stroke="#FF8CB8" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M38 56l-10 24M50 56v28M62 56l10 24" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" opacity=".55"/>' +
      '<circle cx="50" cy="30" r="3.5" fill="#FFE58F"/>',
    pants: S +
      '<path d="M26 16h48v74H56L50 48l-6 42H26z" fill="#7FB7EE" ' + I + '/>' +
      '<rect x="26" y="16" width="48" height="12" rx="3" fill="#A9D9FA" ' + I + '/>' +
      '<path d="M50 28v16M30 34q8 8 12 0M58 34q6 8 12 0" fill="none" stroke="#514168" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M28 80h14M58 80h14" stroke="#FFE58F" stroke-width="3.4" stroke-linecap="round"/>',
    headband: S +
      '<path d="M18 76V54a32 32 0 0 1 64 0v22" fill="none" stroke="#514168" stroke-width="11" stroke-linecap="round"/>' +
      '<path d="M18 76V54a32 32 0 0 1 64 0v22" fill="none" stroke="#DCC6F5" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M50 20l-14-10v20zM50 20l14-10v20z" fill="#FF8CB8" ' + I + '/>',
    // ---- Barbie, fashion & doll playsets ----
    barbie: '<ellipse cx="50" cy="95" rx="31" ry="3.8" fill="#514168" opacity=".14"/>' +
      // Lush wavy blonde back hair & bouncy high side ponytail
      '<path d="M62 19c14-5 24 8 18 27c-3 10-8 16-14 14c4-7 5-15 1-23c-2-5-5-9-5-18z" fill="#FFE17D" stroke="#514168" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<path d="M71 27c6 7 6 18 0 26" fill="none" stroke="#FFF6C9" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M35 23c-6 8-8 22-3 34c5 2 10 0 11-5l-4-12h22l-4 12c1 5 6 7 11 5c5-12 3-26-3-34z" fill="#F4C24D" stroke="#514168" stroke-width="2.4" stroke-linejoin="round"/>' +
      // Pink scrunchie bow holding ponytail
      '<circle cx="62" cy="20" r="4" fill="#FF5BA4" stroke="#514168" stroke-width="1.8"/>' +
      '<path d="M63 18l6-4l-1 6z" fill="#FF8CC2" stroke="#514168" stroke-width="1.4" stroke-linejoin="round"/>' +
      // Graceful arms (left gently waving out, right resting poised on waist)
      '<path d="M40 46Q29 45 25 36" fill="none" stroke="#514168" stroke-width="7.8" stroke-linecap="round"/>' +
      '<path d="M40 46Q29 45 25 36" fill="none" stroke="#FAD6BE" stroke-width="3.2" stroke-linecap="round"/>' +
      '<path d="M60 46Q73 48 72 58" fill="none" stroke="#514168" stroke-width="7.8" stroke-linecap="round"/>' +
      '<path d="M60 46Q73 48 72 58" fill="none" stroke="#FAD6BE" stroke-width="3.2" stroke-linecap="round"/>' +
      // Layered pastel-pink & hot-pink sparkly ballgown
      '<path d="M39 55C26 65, 19 79, 22 89q8 5 16 1q12 6 24 0q8 4 16-1C81 79, 74 65, 61 55z" fill="#FF7EB8" stroke="#514168" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M42 56C35 66, 30 78, 32 88q9 4 18 0q9 4 18 0C70 78, 65 66, 58 56z" fill="#FFB3D6"/>' +
      '<path d="M46 56L41 88q9 3 18 0L54 56z" fill="#FFE0EF" opacity=".88"/>' +
      '<path d="M33 67C29 74, 27 81, 28 86M67 67C71 74, 73 81, 72 86" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity=".65"/>' +
      '<path d="M23 86q7.5 3.5 15 0q12.5 5 25 0q7.5 3.5 14 0" fill="none" stroke="#FFE0EF" stroke-width="2" stroke-linecap="round"/>' +
      // Fitted sweetheart bodice + waist ribbon bow
      '<path d="M40 43q5 4 10 1q5 3 10-1l1.5 13q-11.5 3-23 0z" fill="#FF5BA4" stroke="#514168" stroke-width="2.3" stroke-linejoin="round"/>' +
      '<path d="M39 56q11 2.6 22 0" fill="none" stroke="#FFE066" stroke-width="4.2" stroke-linecap="round"/>' +
      '<path d="M50 56l-6-3.2v6.4zM50 56l6-3.2v6.4z" fill="#FFE58F" stroke="#514168" stroke-width="1.5" stroke-linejoin="round"/>' +
      '<circle cx="50" cy="56" r="2.2" fill="#FFE066" stroke="#514168" stroke-width="1.4"/>' +
      // Slender neck & pearl necklace
      '<rect x="46.8" y="37.5" width="6.4" height="6.5" rx="2.2" fill="#FAD6BE" stroke="#514168" stroke-width="2"/>' +
      '<circle cx="46.5" cy="42.5" r="1.2" fill="#FFFFFF"/><circle cx="50" cy="43.5" r="1.2" fill="#FFFFFF"/><circle cx="53.5" cy="42.5" r="1.2" fill="#FFFFFF"/>' +
      // Sweet oval face with expressive sparkly eyes, lashes, blush & smile
      '<ellipse cx="50" cy="27" rx="13" ry="12.2" fill="#FAD6BE" stroke="#514168" stroke-width="2.4"/>' +
      // Side-swept golden bangs
      '<path d="M36 25c0-10 7-15.5 15-15c7 .5 12.5 5 12.5 14c-4-5-9-7-14-5c-5 2-9 5-13.5 6z" fill="#FFE17D" stroke="#514168" stroke-width="2.3" stroke-linejoin="round"/>' +
      '<path d="M41 16q8-3.5 15-1" fill="none" stroke="#FFF6C9" stroke-width="2.1" stroke-linecap="round"/>' +
      // Cute eyes with eyelashes, blue iris tint & catchlights
      '<path d="M41.8 25.5q2-2.2 4.8-1.5M53.4 24q2.8-.7 4.8 1.5" fill="none" stroke="#514168" stroke-width="1.8" stroke-linecap="round"/>' +
      '<ellipse cx="44.8" cy="28" rx="2.5" ry="2.9" fill="#514168"/><ellipse cx="55.2" cy="28" rx="2.5" ry="2.9" fill="#514168"/>' +
      '<path d="M43 29.8q1.8 1.2 3.6 0M53.4 29.8q1.8 1.2 3.6 0" stroke="#7CC0FF" stroke-width="1.4" stroke-linecap="round" fill="none"/>' +
      '<circle cx="44" cy="27" r="1.1" fill="#FFFFFF"/><circle cx="54.4" cy="27" r="1.1" fill="#FFFFFF"/>' +
      '<ellipse cx="40.5" cy="32" rx="2.6" ry="1.4" fill="#FF8CB8" opacity=".68"/><ellipse cx="59.5" cy="32" rx="2.6" ry="1.4" fill="#FF8CB8" opacity=".68"/>' +
      '<path d="M47 33.8q3 2.8 6 0" fill="none" stroke="#E04B8B" stroke-width="2" stroke-linecap="round"/>' +
      // Sparkly gold tiara with pink heart gem
      '<path d="M42 13l3-4l2.5 3.5l2.5-5.5l2.5 5.5l2.5-3.5l3 4z" fill="#FFE58F" stroke="#514168" stroke-width="1.7" stroke-linejoin="round"/>' +
      '<circle cx="50" cy="11.5" r="1.5" fill="#FF5BA4"/>' +
      // Glam twinkle sparkles
      '<path d="M18 22l1.2 3l3 1.2l-3 1.2l-1.2 3l-1.2-3l-3-1.2l3-1.2z" fill="#FFE066"/>' +
      '<path d="M84 62l1.2 3l3 1.2l-3 1.2l-1.2 3l-1.2-3l-3-1.2l3-1.2z" fill="#FFE066"/>' +
      '<circle cx="19" cy="70" r="2" fill="#FFB3D6"/><circle cx="83" cy="21" r="2" fill="#FFB3D6"/>',
    mermaid: '<ellipse cx="50" cy="95" rx="28" ry="3.8" fill="#514168" opacity=".14"/>' +
      // Lush wavy coral-pink mermaid hair fanning behind shoulders
      '<path d="M35 20c-11 6-15 20-8 31c-2 4-1 10 5 11c5 1 11-5 11-12h14c0 7 6 13 11 12c6-1 7-7 5-11c7-11 3-25-8-31c-5-7-25-7-30 0z" fill="#FF79AB" stroke="#514168" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<path d="M29 30c-3 8 0 16 4 21M71 30c3 8 0 16-4 21" fill="none" stroke="#FFC2D9" stroke-width="2.4" stroke-linecap="round"/>' +
      // Gentle playful arms
      '<path d="M40 45Q29 44 25 36" fill="none" stroke="#514168" stroke-width="7.8" stroke-linecap="round"/>' +
      '<path d="M40 45Q29 44 25 36" fill="none" stroke="#FAD6BE" stroke-width="3.2" stroke-linecap="round"/>' +
      '<path d="M60 45Q71 48 75 42" fill="none" stroke="#514168" stroke-width="7.8" stroke-linecap="round"/>' +
      '<path d="M60 45Q71 48 75 42" fill="none" stroke="#FAD6BE" stroke-width="3.2" stroke-linecap="round"/>' +
      // Slim torso & neck
      '<path d="M41.5 42h17l-1.5 14h-14z" fill="#FAD6BE" stroke="#514168" stroke-width="2.2" stroke-linejoin="round"/>' +
      // Lavender scallop seashell top
      '<path d="M41 44q4.5-4.5 9 0q4.5-4.5 9 0q-2 7-9 4.5q-7 2.5-9-4.5z" fill="#C9A8F5" stroke="#514168" stroke-width="2.1" stroke-linejoin="round"/>' +
      '<path d="M45.5 43.5v4.5M54.5 43.5v4.5" stroke="#9B75CC" stroke-width="1.4" stroke-linecap="round"/>' +
      '<circle cx="50" cy="46.5" r="1.7" fill="#FFFFFF" stroke="#514168" stroke-width="1"/>' +
      // Fanned two-lobed tail fluke fin (behind tail tip)
      '<path d="M58 80c-4 8-13 13-18 9c4-6 9-10 14-12c5 1 11 4 17 2c6-2 10-8 12-13c-7 0-15 4-21 10z" fill="#9CEFE0" stroke="#514168" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<path d="M56 81l-8 5M62 79l12-4" stroke="#3FB09B" stroke-width="1.6" stroke-linecap="round"/>' +
      // Graceful S-curved aqua-teal fish tail
      '<path d="M42 54C36 66, 40 80, 56 83L61 78C50 74, 53 64, 58 54z" fill="#5BD6BA" stroke="#514168" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<path d="M45 56C41 66, 44 76, 54 79" fill="none" stroke="#9CEFE0" stroke-width="3" stroke-linecap="round" opacity=".8"/>' +
      // Delicate nested fish scales
      '<path d="M42 62q4 3 8 0q4 3 7 0M41 68q4 3 8 0q4 3 6 0M44 74q4 3 8 0" fill="none" stroke="#2D8C78" stroke-width="1.5" stroke-linecap="round"/>' +
      // Soft ruffled hip waist fin
      '<path d="M41 53q-5 3-3 8q7-1 12-4q5 3 12 4q2-5-3-8q-9 3-18 0z" fill="#9CEFE0" stroke="#514168" stroke-width="2" stroke-linejoin="round"/>' +
      // Head & adorable face
      '<rect x="46.8" y="36.5" width="6.4" height="6" rx="2" fill="#FAD6BE" stroke="#514168" stroke-width="2"/>' +
      '<ellipse cx="50" cy="26.5" rx="12.8" ry="12" fill="#FAD6BE" stroke="#514168" stroke-width="2.4"/>' +
      // Side-parted wavy bangs
      '<path d="M37 25c0-10 7-15 15-14.5c7 .5 11.5 5 11.5 13c-4-4-8-6-13-4c-4.5 2-8.5 5-13.5 5.5z" fill="#FF79AB" stroke="#514168" stroke-width="2.3" stroke-linejoin="round"/>' +
      '<path d="M42 15.5q7-3 14-1" fill="none" stroke="#FFC2D9" stroke-width="2" stroke-linecap="round"/>' +
      // Starfish hair clip
      '<path d="M61 14l1.7 3.3l3.6.5l-2.6 2.5l.6 3.6l-3.3-1.7l-3.3 1.7l.6-3.6l-2.6-2.5l3.6-.5z" fill="#FFE066" stroke="#514168" stroke-width="1.5" stroke-linejoin="round"/>' +
      // Sparkly eyes, lashes, cheeks & smile
      '<path d="M42 25q2-2 4.6-1.3M53.4 23.7q2.6-.7 4.6 1.3" fill="none" stroke="#514168" stroke-width="1.7" stroke-linecap="round"/>' +
      '<ellipse cx="44.8" cy="27.5" rx="2.4" ry="2.8" fill="#514168"/><ellipse cx="55.2" cy="27.5" rx="2.4" ry="2.8" fill="#514168"/>' +
      '<path d="M43 29.2q1.8 1.2 3.6 0M53.4 29.2q1.8 1.2 3.6 0" stroke="#5BD6BA" stroke-width="1.4" stroke-linecap="round" fill="none"/>' +
      '<circle cx="44" cy="26.6" r="1.1" fill="#FFFFFF"/><circle cx="54.4" cy="26.6" r="1.1" fill="#FFFFFF"/>' +
      '<ellipse cx="40.8" cy="31.5" rx="2.5" ry="1.4" fill="#FF8CB8" opacity=".68"/><ellipse cx="59.2" cy="31.5" rx="2.5" ry="1.4" fill="#FF8CB8" opacity=".68"/>' +
      '<path d="M47 33q3 2.8 6 0" fill="none" stroke="#E04B8B" stroke-width="2" stroke-linecap="round"/>' +
      // Floating water bubbles
      '<circle cx="19" cy="24" r="3.5" fill="#DCF6FF" stroke="#7AC8EA" stroke-width="1.6"/><circle cx="18" cy="22.8" r="1" fill="#FFFFFF"/>' +
      '<circle cx="80" cy="28" r="2.8" fill="#DCF6FF" stroke="#7AC8EA" stroke-width="1.5"/>' +
      '<circle cx="22" cy="64" r="2.5" fill="#DCF6FF" stroke="#7AC8EA" stroke-width="1.4"/>',
    fairy: '<ellipse cx="50" cy="95" rx="28" ry="3.8" fill="#514168" opacity=".14"/>' +
      // Four delicate translucent butterfly-style fairy wings
      '<path d="M46 47C30 24, 11 28, 15 47C18 56, 33 57, 46 53z" fill="#DCF3FF" stroke="#6F618F" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<path d="M54 47C70 24, 89 28, 85 47C82 56, 67 57, 54 53z" fill="#DCF3FF" stroke="#6F618F" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<path d="M47 52C32 55, 22 65, 28 73C35 77, 44 68, 48 56z" fill="#EFE4FF" stroke="#6F618F" stroke-width="2.1" stroke-linejoin="round"/>' +
      '<path d="M53 52C68 55, 78 65, 72 73C65 77, 56 68, 52 56z" fill="#EFE4FF" stroke="#6F618F" stroke-width="2.1" stroke-linejoin="round"/>' +
      '<path d="M23 41q8-6 15 2M77 41q-8-6-15 2" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>' +
      '<circle cx="23" cy="45" r="2.2" fill="#FFB3D6" opacity=".8"/><circle cx="77" cy="45" r="2.2" fill="#FFB3D6" opacity=".8"/>' +
      // Dainty fairy legs & curled mint slippers
      '<path d="M44 74v13M56 74v13" stroke="#514168" stroke-width="7.4" stroke-linecap="round"/>' +
      '<path d="M44 74v13M56 74v13" stroke="#FAD6BE" stroke-width="3.2" stroke-linecap="round"/>' +
      '<path d="M39 87q5-2 8 1q-2 4-7 3q-3-1-1-4zM53 88q3-3 8-1q2 3-1 4q-5 1-7-3z" fill="#8CE0B8" stroke="#514168" stroke-width="2" stroke-linejoin="round"/>' +
      // Raised wand arm & tilted golden star wand
      '<path d="M60 46Q70 43 74 35" fill="none" stroke="#514168" stroke-width="7.8" stroke-linecap="round"/>' +
      '<path d="M60 46Q70 43 74 35" fill="none" stroke="#FAD6BE" stroke-width="3.2" stroke-linecap="round"/>' +
      '<path d="M74 35L83 18" stroke="#FFE066" stroke-width="3.2" stroke-linecap="round"/>' +
      '<path d="M74 35L83 18" stroke="#514168" stroke-width="1" stroke-linecap="round" opacity=".4"/>' +
      '<path d="M84 11l2.2 4.5l4.8.7l-3.5 3.4l.8 4.8l-4.3-2.3l-4.3 2.3l.8-4.8l-3.5-3.4l4.8-.7z" fill="#FFE066" stroke="#514168" stroke-width="1.6" stroke-linejoin="round"/>' +
      // Left graceful arm
      '<path d="M40 46Q30 50 26 57" fill="none" stroke="#514168" stroke-width="7.8" stroke-linecap="round"/>' +
      '<path d="M40 46Q30 50 26 57" fill="none" stroke="#FAD6BE" stroke-width="3.2" stroke-linecap="round"/>' +
      // Layered mint leaf under-skirt + lavender flower-petal over-skirt
      '<path d="M41 55L30 78l10-3l10 6l10-6l10 3L59 55z" fill="#9CE8C4" stroke="#514168" stroke-width="2.3" stroke-linejoin="round"/>' +
      '<path d="M40 54L33 70q6 4 9-1q4 7 8 0q4 7 8 0q3 5 9 1L60 54z" fill="#CEB2F5" stroke="#514168" stroke-width="2.3" stroke-linejoin="round"/>' +
      // Lavender bodice with mint leaf straps & gold bow sash
      '<path d="M42 43h16l2 12H40z" fill="#B996EE" stroke="#514168" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<path d="M40 54.5q10 2.4 20 0" stroke="#FFE066" stroke-width="3.6" stroke-linecap="round"/>' +
      '<circle cx="50" cy="54.8" r="2.1" fill="#FFE58F" stroke="#514168" stroke-width="1.3"/>' +
      // Cute top hair bun & neck & oval head
      '<circle cx="50" cy="12" r="6.8" fill="#FFE17D" stroke="#514168" stroke-width="2.3"/>' +
      '<path d="M47 10q3-2 6 0" fill="none" stroke="#FFF6C9" stroke-width="1.8" stroke-linecap="round"/>' +
      '<rect x="46.8" y="37" width="6.4" height="6" rx="2" fill="#FAD6BE" stroke="#514168" stroke-width="2"/>' +
      '<ellipse cx="50" cy="27.5" rx="12.5" ry="11.6" fill="#FAD6BE" stroke="#514168" stroke-width="2.4"/>' +
      // Soft wispy golden bangs
      '<path d="M37.5 26c0-9.5 6.5-14 12.5-14s12.5 4.5 12.5 14c-3.5-4-7.5-6-12.5-4c-5-2-9 0-12.5 4z" fill="#FFE17D" stroke="#514168" stroke-width="2.2" stroke-linejoin="round"/>' +
      // Tiny pastel flower crown at bun base
      '<circle cx="43.5" cy="16.5" r="2.8" fill="#FF8CC2" stroke="#514168" stroke-width="1.3"/>' +
      '<circle cx="50" cy="15.2" r="3" fill="#9CE8C4" stroke="#514168" stroke-width="1.3"/>' +
      '<circle cx="56.5" cy="16.5" r="2.8" fill="#FFE58F" stroke="#514168" stroke-width="1.3"/>' +
      // Sparkly kawaii eyes, lashes, cheeks & smile
      '<path d="M42.2 26.2q2-1.8 4.4-1.2M53.4 25q2.4-.6 4.4 1.2" fill="none" stroke="#514168" stroke-width="1.6" stroke-linecap="round"/>' +
      '<ellipse cx="44.8" cy="28.5" rx="2.3" ry="2.7" fill="#514168"/><ellipse cx="55.2" cy="28.5" rx="2.3" ry="2.7" fill="#514168"/>' +
      '<circle cx="44" cy="27.6" r="1" fill="#FFFFFF"/><circle cx="54.4" cy="27.6" r="1" fill="#FFFFFF"/>' +
      '<ellipse cx="41" cy="32.2" rx="2.5" ry="1.3" fill="#FF8CB8" opacity=".68"/><ellipse cx="59" cy="32.2" rx="2.5" ry="1.3" fill="#FF8CB8" opacity=".68"/>' +
      '<path d="M47.2 33.8q2.8 2.6 5.6 0" fill="none" stroke="#E04B8B" stroke-width="1.9" stroke-linecap="round"/>' +
      // Floating pixie dust sparkles
      '<path d="M18 22l1.2 2.8l2.8 1.2l-2.8 1.2l-1.2 2.8l-1.2-2.8l-2.8-1.2l2.8-1.2z" fill="#FFE066"/>' +
      '<circle cx="71" cy="14" r="1.8" fill="#FFE066"/><circle cx="88" cy="30" r="1.8" fill="#FFB3D6"/><circle cx="20" cy="74" r="1.8" fill="#CEB2F5"/>',
    fashioncloset: S +
      '<path d="M14 22c0-7 5-10 12-10h48c7 0 12 3 12 10v62a6 6 0 0 1-6 6H20a6 6 0 0 1-6-6z" fill="#FF9FC9" stroke="#514168" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<path d="M22 12q28-7 56 0z" fill="#FF66AA" stroke="#514168" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<path d="M50 7l1.6 3l3.4.5l-2.4 2.2l.6 3.3l-3.2-1.6l-3.2 1.6l.6-3.3l-2.4-2.2l3.4-.5z" fill="#FFE58F" stroke="#514168" stroke-width="1.4"/>' +
      '<rect x="21" y="21" width="26.5" height="60" rx="5" fill="#FFF2F8" stroke="#514168" stroke-width="2.4"/>' +
      '<rect x="52.5" y="21" width="26.5" height="60" rx="5" fill="#FFF2F8" stroke="#514168" stroke-width="2.4"/>' +
      // Cute hanging mini dress on left door window
      '<path d="M26 32h16" stroke="#514168" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M34 32q0-4 3-4" fill="none" stroke="#514168" stroke-width="1.6"/>' +
      '<path d="M30 37h8l5 22h-18z" fill="#CEB2F5" stroke="#514168" stroke-width="1.8" stroke-linejoin="round"/>' +
      '<path d="M30 44h8" stroke="#FFE066" stroke-width="2.6"/>' +
      // Cute hanging shoe & bow on right door
      '<ellipse cx="66" cy="40" rx="8" ry="13" fill="#DCF3FF" stroke="#FF7EB8" stroke-width="2"/>' +
      '<path d="M62 34l6-6M62 42l8-8" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>' +
      '<circle cx="44" cy="52" r="3" fill="#FFE58F" stroke="#514168" stroke-width="1.6"/>' +
      '<circle cx="56" cy="52" r="3" fill="#FFE58F" stroke="#514168" stroke-width="1.6"/>' +
      '<rect x="22" y="84" width="10" height="7" rx="2" fill="#FF66AA" stroke="#514168" stroke-width="2"/>' +
      '<rect x="68" y="84" width="10" height="7" rx="2" fill="#FF66AA" stroke="#514168" stroke-width="2"/>',
    stroller: S +
      '<path d="M12 24h10l9 42h42" fill="none" stroke="#514168" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M32 66l12-12m28 12L58 54" stroke="#514168" stroke-width="3.6" stroke-linecap="round"/>' +
      '<circle cx="32" cy="81" r="9.5" fill="#514168"/><circle cx="32" cy="81" r="5" fill="#FFE58F"/><circle cx="32" cy="81" r="2" fill="#FFFFFF"/>' +
      '<circle cx="70" cy="81" r="9.5" fill="#514168"/><circle cx="70" cy="81" r="5" fill="#FFE58F"/><circle cx="70" cy="81" r="2" fill="#FFFFFF"/>' +
      '<path d="M44 48a28 28 0 0 1 32-16l-2 20H44z" fill="#FF7EB8" stroke="#514168" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M56 32l-4 18M68 33l-1 17" stroke="#FFB3D6" stroke-width="2"/>' +
      '<path d="M24 49h54c-1 18-12 26-27 26s-26-8-27-26z" fill="#FFC2DE" stroke="#514168" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M25 53q5 4 10 0q5 4 10 0q6 4 11 0q5 4 10 0q5 4 10 0" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>' +
      '<circle cx="14" cy="24" r="4" fill="#FF5BA4" stroke="#514168" stroke-width="2"/>',
    teaset: S +
      '<ellipse cx="50" cy="79" rx="44" ry="12" fill="#FFE58F" stroke="#514168" stroke-width="2.5"/>' +
      '<ellipse cx="50" cy="76" rx="37" ry="8" fill="#FFF3C4"/>' +
      // Cute pastel teapot with spout, curved handle & domed lid
      '<path d="M20 53q-8-5-11 2q3 6 12 8z" fill="#FF9FC9" stroke="#514168" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<path d="M46 47q10-2 8 10q-2 10-10 8" fill="none" stroke="#514168" stroke-width="4.8" stroke-linecap="round"/>' +
      '<path d="M46 47q10-2 8 10q-2 10-10 8" fill="none" stroke="#FF9FC9" stroke-width="2.2" stroke-linecap="round"/>' +
      '<ellipse cx="34" cy="59" rx="16.5" ry="14" fill="#FF9FC9" stroke="#514168" stroke-width="2.5"/>' +
      '<path d="M24 46q10-10 20 0z" fill="#FF66AA" stroke="#514168" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<circle cx="34" cy="39" r="3.4" fill="#FFE58F" stroke="#514168" stroke-width="2"/>' +
      '<path d="M24 58q4 6 10 2" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity=".75"/>' +
      '<circle cx="40" cy="60" r="2" fill="#FFFFFF" opacity=".85"/>' +
      // Matching teacup & saucer
      '<ellipse cx="70" cy="74" rx="14" ry="4" fill="#FFFFFF" stroke="#514168" stroke-width="2"/>' +
      '<path d="M60 56h20v8q0 10-10 10t-10-10z" fill="#A9D9FA" stroke="#514168" stroke-width="2.3" stroke-linejoin="round"/>' +
      '<path d="M80 58h4q5 0 5 5t-5 5h-4" fill="none" stroke="#514168" stroke-width="2.8" stroke-linecap="round"/>' +
      '<path d="M66 50q2-5 0-9M73 48q2-5 0-9" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" opacity=".85"/>',
    vanity: S +
      '<path d="M22 68l-3 22M78 68l3 22" stroke="#FF66AA" stroke-width="6.5" stroke-linecap="round"/>' +
      '<path d="M22 68l-3 22M78 68l3 22" stroke="#514168" stroke-width="1.6" stroke-linecap="round" opacity=".35"/>' +
      '<rect x="14" y="56" width="72" height="14" rx="5" fill="#FF9FC9" stroke="#514168" stroke-width="2.5"/>' +
      '<rect x="34" y="60" width="32" height="7" rx="3" fill="#FFF0F6" stroke="#514168" stroke-width="1.8"/>' +
      '<circle cx="50" cy="63.5" r="2.2" fill="#FFE58F" stroke="#514168" stroke-width="1.4"/>' +
      // Fancy scalloped oval vanity mirror with glowing frame dots
      '<ellipse cx="50" cy="33" rx="22" ry="23" fill="#FF7EB8" stroke="#514168" stroke-width="2.5"/>' +
      '<ellipse cx="50" cy="33" rx="15" ry="16" fill="#DCF3FF" stroke="#514168" stroke-width="2.1"/>' +
      '<path d="M41 25l8-8M41 36l13-13" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="32" cy="25" r="2" fill="#FFE58F"/><circle cx="32" cy="40" r="2" fill="#FFE58F"/>' +
      '<circle cx="68" cy="25" r="2" fill="#FFE58F"/><circle cx="68" cy="40" r="2" fill="#FFE58F"/>' +
      '<path d="M50 8l2 3.2l3.5.5l-2.5 2.4l.6 3.5l-3.6-1.8l-3.6 1.8l.6-3.5l-2.5-2.4l3.5-.5z" fill="#FFE58F" stroke="#514168" stroke-width="1.5"/>' +
      // Tiny perfume bottle on tabletop
      '<rect x="20" y="47" width="8" height="9" rx="2" fill="#CEB2F5" stroke="#514168" stroke-width="1.6"/>' +
      '<rect x="22" y="43" width="4" height="4" rx="1" fill="#FFE58F" stroke="#514168" stroke-width="1.4"/>',
    shoppingcart: S +
      '<circle cx="34" cy="84" r="7" fill="#514168"/><circle cx="70" cy="84" r="7" fill="#514168"/>' +
      '<path d="M12 24h10l12 46h46l8-32H28" fill="none" stroke="#514168" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>' +
      '<path d="M36 38v32M52 38v32M68 38v32M32 52h50" stroke="#A9D9FA" stroke-width="3.4"/>',
    // ---- Vehicles, construction & space ----
    racecar: S +
      '<path d="M8 70l6-14h18l14-14h24l18 14 6 6v8z" fill="#FF7A7A" ' + I + '/>' +
      '<path d="M10 48h12l-6 10" stroke="#514168" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M20 62h64" stroke="#FFE58F" stroke-width="5"/>' +
      '<circle cx="28" cy="74" r="10" fill="#514168"/><circle cx="74" cy="74" r="10" fill="#514168"/>' +
      '<circle cx="28" cy="74" r="4" fill="#FFE58F"/><circle cx="74" cy="74" r="4" fill="#FFE58F"/>',
    schoolbus: S +
      '<rect x="10" y="28" width="80" height="48" rx="10" fill="#FFE066" ' + I + '/>' +
      '<rect x="18" y="36" width="14" height="16" rx="3" fill="#D7EEFC" stroke="#514168" stroke-width="2.4"/>' +
      '<rect x="38" y="36" width="14" height="16" rx="3" fill="#D7EEFC" stroke="#514168" stroke-width="2.4"/>' +
      '<rect x="58" y="36" width="14" height="16" rx="3" fill="#D7EEFC" stroke="#514168" stroke-width="2.4"/>' +
      '<path d="M10 60h80" stroke="#514168" stroke-width="3.4"/>' +
      '<circle cx="28" cy="78" r="9.5" fill="#514168"/><circle cx="72" cy="78" r="9.5" fill="#514168"/>' +
      '<circle cx="28" cy="78" r="4" fill="#FFFFFF"/><circle cx="72" cy="78" r="4" fill="#FFFFFF"/>',
    firetruck: S +
      '<rect x="12" y="40" width="52" height="36" rx="6" fill="#FF7A7A" ' + I + '/>' +
      '<path d="M64 44h16l10 14v18H64z" fill="#FF9F9F" ' + I + '/>' +
      '<path d="M18 32h40M24 26v12M38 26v12M52 26v12" stroke="#FFE58F" stroke-width="4" stroke-linecap="round"/>' +
      '<rect x="70" y="36" width="8" height="8" rx="3" fill="#A9D9FA" stroke="#514168" stroke-width="2"/>' +
      '<circle cx="28" cy="78" r="9.5" fill="#514168"/><circle cx="74" cy="78" r="9.5" fill="#514168"/>' +
      '<circle cx="28" cy="78" r="4" fill="#FFFFFF"/><circle cx="74" cy="78" r="4" fill="#FFFFFF"/>',
    ambulance: S +
      '<rect x="12" y="32" width="52" height="44" rx="6" fill="#FFFFFF" ' + I + '/>' +
      '<path d="M64 42h16l10 16v18H64z" fill="#D7EEFC" ' + I + '/>' +
      '<path d="M38 42v20M28 52h20" stroke="#FF7A7A" stroke-width="7" stroke-linecap="round"/>' +
      '<rect x="64" y="24" width="12" height="8" rx="3" fill="#FF7A7A" stroke="#514168" stroke-width="2"/>' +
      '<circle cx="28" cy="78" r="9.5" fill="#514168"/><circle cx="74" cy="78" r="9.5" fill="#514168"/>' +
      '<circle cx="28" cy="78" r="4" fill="#A9D9FA"/><circle cx="74" cy="78" r="4" fill="#A9D9FA"/>',
    bulldozer: S +
      '<path d="M12 42h40l8 26H12z" fill="#FFE066" ' + I + '/>' +
      '<rect x="52" y="34" width="24" height="34" rx="5" fill="#FFB35C" ' + I + '/>' +
      '<rect x="56" y="40" width="16" height="14" rx="3" fill="#D7EEFC" stroke="#514168" stroke-width="2.2"/>' +
      '<path d="M76 52h10l6 18H76z" fill="#C7C1DA" ' + I + '/>' +
      '<circle cx="28" cy="74" r="10" fill="#514168"/><circle cx="68" cy="74" r="10" fill="#514168"/>',
    tractor: S +
      '<rect x="50" y="28" width="24" height="36" rx="5" fill="#A7E8C6" ' + I + '/>' +
      '<rect x="20" y="44" width="32" height="22" rx="5" fill="#7ED4A8" ' + I + '/>' +
      '<rect x="55" y="34" width="14" height="14" rx="2" fill="#D7EEFC" stroke="#514168" stroke-width="2.2"/>' +
      '<rect x="26" y="30" width="6" height="14" rx="2" fill="#514168"/>' +
      '<circle cx="66" cy="70" r="18" fill="#514168"/><circle cx="66" cy="70" r="8" fill="#FFE58F"/>' +
      '<circle cx="26" cy="76" r="11" fill="#514168"/><circle cx="26" cy="76" r="4.5" fill="#FFE58F"/>',
    submarine: S +
      '<path d="M50 38V22h10" fill="none" stroke="#514168" stroke-width="6" stroke-linecap="round"/>' +
      '<ellipse cx="50" cy="58" rx="38" ry="20" fill="#FFE066" ' + I + '/>' +
      '<circle cx="34" cy="58" r="6.5" fill="#D7EEFC" stroke="#514168" stroke-width="2.4"/>' +
      '<circle cx="54" cy="58" r="6.5" fill="#D7EEFC" stroke="#514168" stroke-width="2.4"/>' +
      '<circle cx="72" cy="58" r="5" fill="#D7EEFC" stroke="#514168" stroke-width="2.2"/>',
    astronaut: '<ellipse cx="50" cy="95" rx="28" ry="3.8" fill="#514168" opacity=".14"/>' +
      // Backpack life-support unit
      '<rect x="26" y="46" width="48" height="28" rx="9" fill="#DCE6F5" stroke="#514168" stroke-width="2.5"/>' +
      // Legs & chunky space boots
      '<rect x="35" y="70" width="12" height="18" rx="5" fill="#FFFFFF" stroke="#514168" stroke-width="2.4"/>' +
      '<rect x="53" y="70" width="12" height="18" rx="5" fill="#FFFFFF" stroke="#514168" stroke-width="2.4"/>' +
      '<rect x="33" y="83" width="15" height="8" rx="4" fill="#FF9F68" stroke="#514168" stroke-width="2.2"/>' +
      '<rect x="52" y="83" width="15" height="8" rx="4" fill="#FF9F68" stroke="#514168" stroke-width="2.2"/>' +
      // Waving puffy arms
      '<path d="M33 53Q22 48 20 37" fill="none" stroke="#514168" stroke-width="11" stroke-linecap="round"/>' +
      '<path d="M33 53Q22 48 20 37" fill="none" stroke="#FFFFFF" stroke-width="6.2" stroke-linecap="round"/>' +
      '<circle cx="19.5" cy="36" r="5" fill="#FF9F68" stroke="#514168" stroke-width="2.2"/>' +
      '<path d="M67 53Q77 56 76 66" fill="none" stroke="#514168" stroke-width="11" stroke-linecap="round"/>' +
      '<path d="M67 53Q77 56 76 66" fill="none" stroke="#FFFFFF" stroke-width="6.2" stroke-linecap="round"/>' +
      '<circle cx="75.5" cy="67" r="5" fill="#FF9F68" stroke="#514168" stroke-width="2.2"/>' +
      // Space suit torso & control panel
      '<rect x="33" y="45" width="34" height="29" rx="10" fill="#FFFFFF" stroke="#514168" stroke-width="2.5"/>' +
      '<rect x="41" y="53" width="18" height="12" rx="3" fill="#EEF4FF" stroke="#514168" stroke-width="2"/>' +
      '<circle cx="45.5" cy="59" r="2.2" fill="#FF7A7A"/><circle cx="50" cy="59" r="2.2" fill="#FFE066"/><circle cx="54.5" cy="59" r="2.2" fill="#7ED4A8"/>' +
      // Big round helmet with shiny sky-blue visor & cute smiling face inside
      '<circle cx="50" cy="29" r="20.5" fill="#FFFFFF" stroke="#514168" stroke-width="2.5"/>' +
      '<path d="M67 18l3-7" stroke="#514168" stroke-width="2.2" stroke-linecap="round"/><circle cx="70.5" cy="10" r="3" fill="#FFE066" stroke="#514168" stroke-width="1.6"/>' +
      '<ellipse cx="50" cy="29.5" rx="14.5" ry="12" fill="#8CD0FA" stroke="#514168" stroke-width="2.3"/>' +
      '<circle cx="44.5" cy="29" r="2.1" fill="#514168"/><circle cx="55.5" cy="29" r="2.1" fill="#514168"/>' +
      '<circle cx="43.8" cy="28.2" r=".8" fill="#FFFFFF"/><circle cx="54.8" cy="28.2" r=".8" fill="#FFFFFF"/>' +
      '<path d="M46.5 34q3.5 2.8 7 0" fill="none" stroke="#514168" stroke-width="1.8" stroke-linecap="round"/>' +
      '<path d="M39 22.5q5-4 11-3" fill="none" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round" opacity=".85"/>' +
      '<path d="M84 18l1.2 2.8l2.8 1.2l-2.8 1.2l-1.2 2.8l-1.2-2.8l-2.8-1.2l2.8-1.2z" fill="#FFE066"/>',
    ufo: S +
      '<path d="M32 48a18 18 0 0 1 36 0z" fill="#D7EEFC" ' + I + '/>' +
      '<ellipse cx="50" cy="56" rx="40" ry="16" fill="#DCC6F5" ' + I + '/>' +
      '<circle cx="28" cy="58" r="4.5" fill="#FFE58F"/><circle cx="50" cy="61" r="4.5" fill="#FF8CB8"/><circle cx="72" cy="58" r="4.5" fill="#A7E8C6"/>',
    // ---- Creative play, classic toys & room extras ----
    bubbles: S +
      '<rect x="24" y="42" width="38" height="48" rx="10" fill="#A9D9FA" ' + I + '/>' +
      '<rect x="28" y="30" width="30" height="12" rx="4" fill="#FF8CB8" ' + I + '/>' +
      '<circle cx="72" cy="24" r="10" fill="#E8F6FF" stroke="#89C4E8" stroke-width="2.6"/>' +
      '<circle cx="56" cy="14" r="6" fill="#E8F6FF" stroke="#89C4E8" stroke-width="2.4"/>' +
      '<circle cx="80" cy="46" r="7" fill="#F8B9D5" stroke="#FF8CB8" stroke-width="2.2" opacity=".8"/>',
    coloringbook: S +
      '<rect x="12" y="20" width="38" height="62" rx="6" fill="#FFFFFF" ' + I + '/>' +
      '<rect x="50" y="20" width="38" height="62" rx="6" fill="#FFFFFF" ' + I + '/>' +
      '<path d="M22 58a10 10 0 0 1 20 0" fill="none" stroke="#FF8CB8" stroke-width="4"/>' +
      '<path d="M26 58a6 6 0 0 1 12 0" fill="none" stroke="#FFE58F" stroke-width="4"/>' +
      '<circle cx="69" cy="42" r="9" fill="#A7E8C6" stroke="#514168" stroke-width="2.2"/>' +
      '<path d="M58 66h22" stroke="#A9D9FA" stroke-width="4" stroke-linecap="round"/>',
    origami: S +
      '<polygon points="12,56 50,24 88,56 50,82" fill="#F8B9D5" ' + I + '/>' +
      '<polygon points="50,24 88,56 50,56" fill="#FFE58F" ' + I + '/>' +
      '<path d="M12 56h76M50 24v58" stroke="#514168" stroke-width="2.6"/>',
    musicbox: S +
      '<rect x="18" y="42" width="64" height="44" rx="8" fill="#F8B9D5" ' + I + '/>' +
      '<path d="M18 42l12-18h40l12 18z" fill="#FFE58F" ' + I + '/>' +
      '<path d="M48 48v-20l14-4v20" fill="none" stroke="#514168" stroke-width="3.6" stroke-linecap="round"/>' +
      '<circle cx="44" cy="48" r="4" fill="#514168"/><circle cx="58" cy="44" r="4" fill="#514168"/>',
    snowsled: S +
      '<path d="M14 68h72q8 0 6-12" fill="none" stroke="#514168" stroke-width="7" stroke-linecap="round"/>' +
      '<rect x="16" y="46" width="64" height="12" rx="5" fill="#FF9F9F" ' + I + '/>' +
      '<path d="M28 58v10M68 58v10" stroke="#514168" stroke-width="5"/>',
    trampoline: S +
      '<path d="M18 60v24M50 68v20M82 60v24" stroke="#514168" stroke-width="6" stroke-linecap="round"/>' +
      '<ellipse cx="50" cy="54" rx="40" ry="18" fill="#A9D9FA" ' + I + '/>' +
      '<ellipse cx="50" cy="54" rx="28" ry="12" fill="#514168"/>',
    marbles: S +
      '<circle cx="34" cy="60" r="18" fill="#A9D9FA" ' + I + '/><path d="M26 52q10 12 16 14" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="64" cy="52" r="18" fill="#FF8CB8" ' + I + '/><path d="M56 44q10 12 16 14" stroke="#FFE58F" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="50" cy="74" r="16" fill="#A7E8C6" ' + I + '/><path d="M44 68q8 8 12 10" stroke="#FFFFFF" stroke-width="3.6" stroke-linecap="round"/>',
    slapbracelet: S +
      '<ellipse cx="50" cy="54" rx="34" ry="20" fill="#FFE58F" ' + I + '/>' +
      '<ellipse cx="50" cy="50" rx="24" ry="12" fill="#FFF9EF" stroke="#514168" stroke-width="2.8"/>' +
      '<path d="M24 58h14M62 58h14" stroke="#FF8CB8" stroke-width="4.5" stroke-linecap="round"/>',
    nightlight: S +
      '<rect x="34" y="70" width="32" height="18" rx="6" fill="#C7C1DA" ' + I + '/>' +
      '<path d="M50 14l9 18 20 3-14 14 3 20-18-10-18 10 3-20-14-14 20-3z" fill="#FFE58F" ' + I + '/>' +
      '<circle cx="44" cy="46" r="2.2" fill="#514168"/><circle cx="56" cy="46" r="2.2" fill="#514168"/>',
    windchime: S +
      '<path d="M24 26h52" stroke="#D9A066" stroke-width="8" stroke-linecap="round"/>' +
      '<path d="M50 10v16" stroke="#514168" stroke-width="4"/>' +
      '<rect x="26" y="28" width="8" height="38" rx="4" fill="#FF9F9F" ' + I + '/>' +
      '<rect x="40" y="28" width="8" height="50" rx="4" fill="#FFE58F" ' + I + '/>' +
      '<rect x="54" y="28" width="8" height="44" rx="4" fill="#A7E8C6" ' + I + '/>' +
      '<rect x="68" y="28" width="8" height="32" rx="4" fill="#A9D9FA" ' + I + '/>',
    racetrack: S +
      '<ellipse cx="50" cy="54" rx="34" ry="30" fill="none" stroke="#514168" stroke-width="14"/>' +
      '<ellipse cx="50" cy="54" rx="34" ry="30" fill="none" stroke="#FFB35C" stroke-width="7"/>' +
      '<rect x="12" y="76" width="76" height="10" rx="5" fill="#A9D9FA" ' + I + '/>',
    // ---- Extra household, kitchen & outdoor items ----
    apron: S +
      '<path d="M36 28V16a14 14 0 0 1 28 0v12" fill="none" stroke="#514168" stroke-width="5"/>' +
      '<path d="M28 28h44l8 60H20z" fill="#A9D9FA" ' + I + '/>' +
      '<rect x="34" y="54" width="32" height="22" rx="5" fill="#FFE58F" stroke="#514168" stroke-width="2.6"/>',
    placemat: S +
      '<rect x="10" y="24" width="80" height="56" rx="10" fill="#FFE58F" ' + I + '/>' +
      '<path d="M18 38h64M18 52h64M18 66h64" stroke="#F2B640" stroke-width="3.6" stroke-linecap="round"/>',
    cuttingboard: S +
      '<rect x="14" y="24" width="60" height="58" rx="10" fill="#E8B87E" ' + I + '/>' +
      '<rect x="70" y="42" width="18" height="22" rx="8" fill="#E8B87E" ' + I + '/>' +
      '<circle cx="79" cy="53" r="3.5" fill="#FFF9EF" stroke="#514168" stroke-width="2"/>',
    vacuum: S +
      '<path d="M56 14v56" stroke="#514168" stroke-width="7" stroke-linecap="round"/>' +
      '<rect x="44" y="28" width="24" height="36" rx="10" fill="#DCC6F5" ' + I + '/>' +
      '<rect x="24" y="70" width="52" height="16" rx="7" fill="#FF8CB8" ' + I + '/>' +
      '<circle cx="64" cy="82" r="7" fill="#514168"/>',
    mailbox: S +
      '<rect x="46" y="64" width="10" height="26" fill="#D9A066" ' + I + '/>' +
      '<path d="M18 66V44a22 22 0 0 1 44 0h16a10 10 0 0 1 10 10v12z" fill="#A9D9FA" ' + I + '/>' +
      '<path d="M62 48V24h14v10H62" fill="#FF7A7A" stroke="#514168" stroke-width="2.6"/>',
    birdhouse: S +
      '<path d="M18 44L50 16l32 28z" fill="#FF9F9F" ' + I + '/>' +
      '<rect x="26" y="44" width="48" height="44" rx="4" fill="#FFE58F" ' + I + '/>' +
      '<circle cx="50" cy="60" r="10" fill="#514168"/>' +
      '<rect x="44" y="73" width="12" height="5" rx="2.5" fill="#D9A066" stroke="#514168" stroke-width="2"/>',
    bugjar: S +
      '<rect x="30" y="16" width="40" height="12" rx="4" fill="#A7E8C6" ' + I + '/>' +
      '<rect x="24" y="28" width="52" height="60" rx="14" fill="#E8F6FF" ' + I + '/>' +
      '<ellipse cx="42" cy="56" rx="8" ry="6" fill="#FFE58F" stroke="#514168" stroke-width="2"/>' +
      '<ellipse cx="58" cy="56" rx="8" ry="6" fill="#FFE58F" stroke="#514168" stroke-width="2"/>' +
      '<path d="M50 48v16" stroke="#514168" stroke-width="3" stroke-linecap="round"/>',
    butterflynet: S +
      '<path d="M22 86l34-40" stroke="#D9A066" stroke-width="8" stroke-linecap="round"/>' +
      '<ellipse cx="64" cy="34" rx="24" ry="18" transform="rotate(-35 64 34)" fill="#E8F6FF" ' + I + '/>' +
      '<path d="M48 34l30 10M56 22l22 14" stroke="#A9D9FA" stroke-width="2.4"/>',
    lantern: S +
      '<path d="M36 22q14-16 28 0" fill="none" stroke="#514168" stroke-width="5" stroke-linecap="round"/>' +
      '<rect x="28" y="22" width="44" height="12" rx="4" fill="#FF9F9F" ' + I + '/>' +
      '<rect x="30" y="34" width="40" height="40" rx="6" fill="#FFE58F" ' + I + '/>' +
      '<rect x="26" y="74" width="48" height="12" rx="4" fill="#FF9F9F" ' + I + '/>',
    sleepingbag: S +
      '<rect x="16" y="28" width="68" height="44" rx="18" fill="#A7E8C6" ' + I + '/>' +
      '<ellipse cx="32" cy="50" rx="12" ry="22" fill="#D8F5E6" stroke="#514168" stroke-width="3"/>' +
      '<path d="M54 28v44M70 28v44" stroke="#514168" stroke-width="3.6"/>'
  };
  for (var k in more) ANIMATION_DRAWINGS[k] = more[k];
  ANIMATION_DRAWING_NAMES = Object.keys(ANIMATION_DRAWINGS);
  var words = {
    // Specific multi-word names first so they win over shorter words (e.g. "paper towel" before "roll"/"paper")
    barbie: ['barbie doll', 'barbie', 'fashion doll', 'باربي'],
    mermaid: ['mermaid doll', 'mermaid'],
    bubblewand: ['bubble wand'],
    magicwand: ['magic wand', 'fairy wand', 'wand', 'عصا سحرية'],
    fairy: ['fairy doll', 'fairy'],
    stroller: ['doll stroller', 'baby stroller', 'stroller', 'pram'],
    vanity: ['vanity table', 'vanity mirror', 'vanity'],
    bulldozer: ['bulldozer', 'dump truck', 'digger', 'construction truck'],
    fashioncloset: ['doll closet', 'fashion closet', 'wardrobe', 'closet'],
    teaset: ['tea set', 'teaset'],
    shoppingcart: ['shopping cart', 'grocery cart'],
    racecar: ['race car', 'racecar', 'hot wheels', 'speed car'],
    schoolbus: ['school bus', 'toy bus', 'bus'],
    firetruck: ['fire truck', 'firetruck', 'fire engine'],
    ambulance: ['ambulance'],
    coloringbook: ['coloring book', 'colouring book', 'sketchbook'],
    musicbox: ['music box'],
    bubbles: ['bubble bottle', 'soap bubbles', 'bubbles'],
    racetrack: ['race track', 'racetrack', 'car track'],
    cuttingboard: ['cutting board', 'chopping board'],
    bugjar: ['bug jar', 'bug catcher'],
    butterflynet: ['butterfly net', 'bug net'],
    sleepingbag: ['sleeping bag'],
    nightlight: ['nightlight', 'night light'],
    slapbracelet: ['slap bracelet'],
    paperbag: ['paper bag', 'lunch bag', 'craft bag'],
    shoebox: ['shoebox', 'shoe box'],
    bowtie: ['bow tie', 'bowtie'],
    piratehat: ['pirate hat'],
    hopperball: ['hopper ball', 'bouncy hopper', 'hop ball'],
    squishy: ['squishy', 'stress ball'],
    dishsoap: ['dish soap', 'dishwashing liquid'],
    teacup: ['teacup', 'tea cup'],
    eggcup: ['egg cup'],
    icecubetray: ['ice cube tray', 'ice tray'],
    chalkboard: ['chalkboard', 'blackboard'],
    binderclip: ['binder clip'],
    paintjar: ['paint jar', 'tempera paint', 'finger paint'],
    pastel: ['oil pastel', 'chalk pastel', 'pastel'],
    bookshelf: ['bookshelf', 'bookcase'],
    bathmat: ['bathmat', 'bath mat'],
    alarmclock: ['alarm clock'],
    hamper: ['laundry hamper', 'laundry basket', 'hamper'],
    vase: ['flower vase', 'vase'],
    tangle: ['tangle toy', 'fidget tangle', 'tangle'],
    saltshaker: ['salt shaker', 'pepper shaker'],
    sharpener: ['pencil sharpener', 'sharpener'],
    binder: ['ring binder', 'binder'],
    rug: ['throw rug', 'area rug', 'rug'],
    trashcan: ['trash can', 'trash bin', 'wastebasket', 'waste basket', 'garbage can'],
    dollhouse: ['dollhouse', 'doll house', 'playhouse'],
    waterbottle: ['water bottle', 'sippy bottle'],
    spraybottle: ['spray bottle', 'squirt bottle'],
    juicebox: ['juice box', 'drink box'],
    baseballbat: ['baseball bat', 'foam bat'],
    bottlecap: ['bottle cap', 'cap lid'],
    cap: ['baseball cap', 'sun cap', 'cap'],
    baseball: ['baseball'],
    golfball: ['golf ball', 'golfball'],
    partyhat: ['party hat', 'birthday hat'],
    pencilcase: ['pencil case', 'pencil pouch', 'crayon box'],
    bookmark: ['bookmark', 'book mark'],
    muffintin: ['muffin tin', 'muffin tray', 'cupcake tin'],
    cupcake: ['cupcake', 'muffin'],
    cape: ['superhero cape', 'cape'],
    mask: ['party mask', 'superhero mask', 'costume mask', 'eye mask', 'mask'],
    tiara: ['tiara', 'princess crown'],
    swimring: ['swim ring', 'pool float', 'floatie', 'life ring', 'inner tube'],
    helmet: ['bike helmet', 'helmet'],
    stamp: ['rubber stamp', 'ink stamp', 'stamp'],
    ovenmitt: ['oven mitt', 'potholder', 'pot holder'],
    dustpan: ['dustpan', 'dust pan'],
    raincoat: ['raincoat', 'rain coat', 'rain jacket'],
    pinecone: ['pinecone', 'pine cone'],
    paperplate: ['paper plate', 'paper plates'],
    papertowel: ['paper towel', 'kitchen roll'],
    gluestick: ['glue stick', 'gluestick'],
    popsicle: ['popsicle stick', 'craft stick', 'lolly stick', 'popsicle'],
    rubberband: ['rubber band', 'elastic band'],
    pipecleaner: ['pipe cleaner', 'chenille stem'],
    cottonball: ['cotton ball', 'cotton wool'],
    pompom: ['pom pom', 'pom-pom', 'pompom'],
    yogurtcup: ['yogurt cup', 'yogurt tub', 'yogurt pot', 'yogurt'],
    tape: ['masking tape', 'painter tape', 'scotch tape', 'duct tape', 'craft tape', 'tape roll', 'tape', 'شريط لاصق'],
    jumprope: ['jump rope', 'skipping rope', 'jumprope', 'حبل قفز'],
    bowlingpin: ['bowling pin', 'skittle'],
    actionfigure: ['action figure', 'superhero toy', 'superhero'],
    magnifying: ['magnifying glass', 'magnifier', 'عدسة مكبرة'],
    walkietalkie: ['walkie talkie', 'walkie-talkie'],
    rubikscube: ['rubik cube', 'rubiks cube', 'puzzle cube', 'magic cube'],
    measuringcup: ['measuring cup', 'measuring jug'],
    cookiecutter: ['cookie cutter'],
    rollingpin: ['rolling pin'],
    wateringcan: ['watering can'],
    paintpalette: ['paint palette', 'palette'],
    paintbrush: ['paint brush', 'paintbrush'],
    paperclip: ['paper clip', 'paperclip'],
    sticky: ['sticky note', 'post it', 'post-it'],
    soccerball: ['soccer ball', 'football ball', 'soccer'],
    basketball: ['basketball', 'basket ball'],
    tennisball: ['tennis ball'],
    chesspiece: ['chess piece', 'chess pawn', 'pawn', 'chess'],
    piggybank: ['piggy bank', 'coin bank'],
    hairclip: ['hair clip', 'barrette', 'bobby pin'],
    lunchbox: ['lunch box', 'lunchbox', 'bento box'],
    skateboard: ['skateboard', 'skate board', 'لوح تزلج'],
    scooter: ['scooter', 'سكوتر'],
    bike: ['bicycle', 'bike', 'trike', 'دراجة'],
    football: ['american football', 'football', 'rugby'],
    racket: ['tennis racket', 'badminton racket', 'racket', 'racquet', 'مضرب'],
    shovel: ['toy shovel', 'sand shovel', 'shovel', 'spade', 'مجرفة'],
    unicorn: ['unicorn', 'يونيكورن'],
    frog: ['toy frog', 'frog', 'ضفدع'],
    puppet: ['hand puppet', 'sock puppet', 'puppet', 'دمية يد'],
    tent: ['play tent', 'teepee', 'tent', 'خيمة'],
    pinwheel: ['pinwheel', 'wind spinner'],
    binoculars: ['binoculars', 'منظار'],
    stethoscope: ['stethoscope'],
    xylophone: ['xylophone', 'إكسيليفون'],
    tambourine: ['tambourine', 'دف'],
    maraca: ['maraca', 'shaker'],
    whistle: ['whistle', 'صفارة'],
    bell: ['hand bell', 'bell', 'جرس'],
    megaphone: ['megaphone', 'bullhorn'],
    spinner: ['fidget spinner', 'spinner'],
    popit: ['pop it', 'pop-it', 'fidget'],
    playdoh: ['play doh', 'play-doh', 'playdoh', 'playdough', 'clay', 'صلصال'],
    slime: ['slime', 'putty', 'سلايم'],
    checker: ['checker', 'checkers'],
    toothpaste: ['toothpaste', 'tooth paste', 'معجون أسنان'],
    shampoo: ['shampoo', 'lotion', 'شامبو'],
    scrunchie: ['scrunchie', 'hair tie'],
    watch: ['wrist watch', 'watch', 'ساعة يد'],
    belt: ['belt', 'حزام'],
    boots: ['rain boots', 'boots', 'boot', 'جزمة'],
    sweater: ['sweater', 'jumper', 'hoodie', 'jacket', 'سترة'],
    thermos: ['thermos', 'flask', 'tumbler'],
    colander: ['colander', 'strainer', 'sieve', 'مصفاة'],
    pot: ['cooking pot', 'saucepan', 'pot', 'قدر'],
    pan: ['frying pan', 'skillet', 'pan', 'مقلاة'],
    broom: ['hand broom', 'broom', 'مكنسة'],
    clipboard: ['clipboard'],
    folder: ['folder', 'binder', 'ملف'],
    calendar: ['calendar', 'تقويم'],
    compass: ['compass', 'بوصلة'],
    globe: ['globe', 'كرة أرضية'],
    beanbag: ['bean bag', 'beanbag'],
    clothespin: ['clothes pin', 'clothespin', 'clothes peg', 'wooden peg'],
    sunglasses: ['sun glasses', 'sunglasses', 'نظارة شمسية'],
    glasses: ['reading glasses', 'eyeglasses', 'glasses', 'نظارة'],
    airplane: ['paper airplane', 'airplane', 'aeroplane', 'plane', 'طائرة'],
    helicopter: ['helicopter', 'chopper', 'heli', 'مروحية', 'هليكوبتر'],
    glue: ['school glue', 'liquid glue', 'glue', 'صمغ', 'غراء'],
    straw: ['drinking straw', 'bendy straw', 'straw', 'مصاصة'],
    foil: ['aluminum foil', 'aluminium foil', 'tin foil', 'foil', 'قصدير'],
    string: ['twine', 'string', 'rope', 'cord', 'خيط'],
    cardboard: ['cardboard sheet', 'cardboard', 'كرتون'],
    notebook: ['spiral notebook', 'notebook', 'journal', 'دفتر'],
    pencil: ['pencil', 'قلم رصاص'],
    ruler: ['ruler', 'مسطرة'],
    eraser: ['eraser', 'rubber', 'ممحاة'],
    newspaper: ['newspaper', 'magazine', 'جريدة'],
    envelope: ['envelope', 'letter', 'ظرف'],
    tray: ['baking tray', 'serving tray', 'tray', 'صينية'],
    coaster: ['coaster'],
    pitcher: ['pitcher', 'jug', 'إبريق'],
    napkin: ['napkin', 'serviette', 'منديل'],
    spatula: ['spatula', 'ملعقة تقليب'],
    whisk: ['whisk', 'خفاقة'],
    funnel: ['funnel', 'قمع'],
    coin: ['coin', 'token', 'عملة'],
    key: ['key', 'مفتاح'],
    flashlight: ['flashlight', 'torch', 'مصباح'],
    blanket: ['blanket', 'quilt', 'throw', 'بطانية'],
    scarf: ['scarf', 'وشاح'],
    slipper: ['slipper', 'شبشب'],
    bag: ['tote bag', 'shopping bag', 'fabric bag', 'pouch'],
    hanger: ['clothes hanger', 'coat hanger', 'hanger', 'علاقة'],
    soap: ['soap bar', 'soap', 'صابون'],
    remote: ['tv remote', 'remote control', 'remote', 'ريموت'],
    boat: ['sailboat', 'toy boat', 'boat', 'ship', 'قارب'],
    rocket: ['toy rocket', 'rocket', 'صاروخ'],
    truck: ['toy truck', 'truck', 'شاحنة'],
    drum: ['toy drum', 'drum', 'طبل'],
    kite: ['kite', 'طائرة ورقية'],
    yoyo: ['yo-yo', 'yoyo'],
    domino: ['domino', 'dominoes', 'دومينو'],
    feather: ['feather', 'ريشة'],
    cone: ['traffic cone', 'play cone', 'plastic cone', 'cone', 'قمع'],
    paperball: ['paper ball', 'crumpled'],
    frisbee: ['frisbee', 'flying disc'],
    cd: ['old cd', 'cd', 'dvd', 'disc'],
    ring: ['stacking ring', 'stacking rings', 'ring'],
    tshirt: ['t-shirt', 'tshirt', 'shirt', 'قميص'], glove: ['glove', 'mitten', 'قفاز'], puzzle: ['puzzle', 'بازل', 'أحجية'],
    doll: ['doll', 'دمية'], robot: ['robot', 'روبوت'], train: ['train', 'قطار'], umbrella: ['umbrella', 'مظلة'],
    backpack: ['backpack', 'school bag', 'book bag', 'حقيبة'], basket: ['basket', 'سلة'], sponge: ['sponge', 'إسفنج'],
    toothbrush: ['toothbrush', 'فرشاة أسنان'], comb: ['comb', 'مشط'], hairbrush: ['hairbrush', 'hair brush', 'brush', 'فرشاة'],
    tissuebox: ['tissue', 'مناديل'], toiletroll: ['toilet roll', 'toilet paper', 'toilet paper roll', 'paper roll'], eggcarton: ['egg carton', 'egg box', 'كرتونة بيض'],
    jar: ['jar', 'برطمان'], lid: ['lid', 'غطاء'], hoop: ['hoop', 'hula', 'طوق'],
    cereal: ['cereal', 'حبوب'], milkcarton: ['milk carton', 'milk jug', 'milk', 'حليب'], clock: ['clock', 'ساعة'], leaf: ['leaf', 'leaves', 'ورقة شجر'],
    stone: ['stone', 'rock', 'pebble', 'حجر'], flower: ['flower', 'وردة', 'زهرة'], shell: ['shell', 'صدفة'], crown: ['crown', 'تاج'],
    button: ['button', 'زر'], marker: ['marker', 'felt pen', 'قلم'], bow: ['bow', 'ribbon', 'شريطة'],
    castle: ['sand castle', 'toy castle', 'castle'],
    plushbunny: ['stuffed bunny', 'plush bunny', 'bunny toy', 'bunny', 'rabbit'],
    plushcat: ['stuffed cat', 'plush cat', 'kitty toy', 'kitten', 'kitty'],
    plushdog: ['stuffed dog', 'plush dog', 'puppy toy', 'puppy', 'doggy'],
    top: ['spinning top', 'dreidel'],
    kaleidoscope: ['kaleidoscope'],
    jackbox: ['jack in the box', 'jack-in-the-box', 'pop up toy'],
    abacus: ['abacus', 'counting beads'],
    boardgame: ['board game', 'game board'],
    telescope: ['telescope', 'spyglass'],
    camera: ['toy camera', 'camera'],
    guitar: ['toy guitar', 'ukulele', 'guitar'],
    piano: ['toy piano', 'keyboard', 'piano'],
    recorder: ['recorder', 'toy flute', 'flute'],
    harmonica: ['harmonica'],
    triangle: ['music triangle', 'musical triangle', 'triangle'],
    microphone: ['microphone', 'mic'],
    headphones: ['headphones', 'headset'],
    shuttlecock: ['shuttlecock', 'badminton birdie', 'birdie'],
    pingpong: ['ping pong paddle', 'ping pong', 'table tennis'],
    goggles: ['swim goggles', 'swimming goggles', 'goggles'],
    rollerskate: ['roller skate', 'rollerblade', 'skate'],
    chalk: ['sidewalk chalk', 'chalk'],
    sticker: ['sticker sheet', 'stickers', 'sticker'],
    bead: ['craft beads', 'beads', 'bead'],
    googlyeye: ['googly eye', 'googly eyes', 'wiggle eye'],
    bubblewrap: ['bubble wrap'],
    calculator: ['calculator'],
    hourglass: ['hourglass', 'sand timer', 'egg timer', 'timer'],
    trophy: ['trophy', 'prize cup'],
    medal: ['medal', 'gold medal'],
    teapot: ['teapot', 'tea kettle', 'kettle'],
    ladle: ['soup ladle', 'ladle'],
    tongs: ['kitchen tongs', 'tongs'],
    cookie: ['cookie', 'biscuit'],
    donut: ['donut', 'doughnut'],
    carrot: ['carrot'],
    strawberry: ['strawberry'],
    watermelon: ['watermelon'],
    pajamas: ['pajamas', 'pyjamas', 'pjs'],
    beanie: ['knit hat', 'winter hat', 'beanie', 'toque'],
    shorts: ['shorts'],
    bracelet: ['friendship bracelet', 'bracelet'],
    mirror: ['hand mirror', 'mirror'],
    bandaid: ['band-aid', 'bandaid', 'bandage', 'plaster'],
    lamp: ['desk lamp', 'lamp'],
    pictureframe: ['picture frame', 'photo frame', 'frame'],
    plant: ['potted plant', 'houseplant', 'plant', 'flowerpot'],
    controller: ['game controller', 'gamepad', 'controller'],
    map: ['treasure map', 'paper map', 'map'],
    acorn: ['acorn'],
    jenga: ['jenga', 'stacking tower', 'tower blocks'],
    tangram: ['tangram'],
    microscope: ['microscope'],
    gears: ['toy gears', 'gear set', 'gears', 'gear'],
    infinitycube: ['infinity cube'],
    pogostick: ['pogo stick', 'pogostick'],
    boomerang: ['boomerang'],
    easel: ['art easel', 'painting easel', 'easel'],
    whiteboard: ['whiteboard', 'dry erase board', 'dry-erase board'],
    fork: ['fork'],
    toaster: ['toaster'],
    microwave: ['microwave'],
    tupperware: ['tupperware', 'food container', 'storage container'],
    bread: ['bread', 'toast', 'loaf'],
    sandwich: ['sandwich'],
    cheese: ['cheese'],
    pizza: ['pizza'],
    grapes: ['grapes', 'grape'],
    pear: ['pear'],
    lemon: ['lemon'],
    stapler: ['desk stapler', 'stapler'],
    holepunch: ['hole punch', 'hole puncher'],
    protractor: ['protractor'],
    sequins: ['sequins', 'sequin'],
    wipes: ['wet wipes', 'baby wipes', 'wipes'],
    caddy: ['supply caddy', 'craft caddy', 'caddy'],
    bed: ['bed', 'mattress'],
    sofa: ['sofa', 'couch', 'loveseat'],
    chair: ['chair', 'stool'],
    curtain: ['curtain', 'curtains', 'drapes'],
    mop: ['mop'],
    detergent: ['laundry detergent', 'detergent'],
    hairdryer: ['hair dryer', 'blow dryer', 'hairdryer'],
    bathtub: ['bathtub', 'bath tub', 'tub'],
    tablet: ['learning tablet', 'kids tablet', 'tablet'],
    necklace: ['necklace'],
    purse: ['purse', 'handbag', 'clutch'],
    dress: ['dress', 'gown'],
    pants: ['pants', 'jeans', 'trousers'],
    headband: ['headband', 'hair band'],
    tractor: ['tractor'],
    submarine: ['submarine'],
    astronaut: ['astronaut', 'spaceman'],
    ufo: ['ufo', 'flying saucer', 'spaceship'],
    origami: ['origami'],
    snowsled: ['snow sled', 'sled', 'sleigh'],
    trampoline: ['trampoline'],
    marbles: ['marbles', 'marble'],
    windchime: ['wind chime', 'windchime'],
    apron: ['apron'],
    placemat: ['placemat', 'place mat'],
    vacuum: ['vacuum cleaner', 'vacuum'],
    mailbox: ['mailbox', 'letterbox'],
    birdhouse: ['birdhouse', 'bird house'],
    lantern: ['camping lantern', 'lantern']
  };
  // put these first, so "toilet roll" wins over "paper" and "hairbrush" over "brush"
  var merged = {};
  for (var w in words) merged[w] = words[w];
  for (var old in DRAWING_WORDS) if (!merged[old]) merged[old] = DRAWING_WORDS[old];
  merged.crayon = ['crayon'];
  merged.cup = ['paper cup', 'plastic cup', 'foam cup', 'cup', 'كوب'];
  DRAWING_WORDS = merged;
  var emoji = {
    '🛹': 'skateboard', '🛴': 'scooter', '🚲': 'bike', '⚽': 'soccerball', '🏀': 'basketball', '🏈': 'football', '🎾': 'tennisball', '🏸': 'racket',
    '🎳': 'bowlingpin', '🦄': 'unicorn', '🐸': 'frog', '⛺': 'tent', '🪄': 'magicwand', '🫧': 'bubblewand', '🔍': 'magnifying', '🔎': 'magnifying',
    '🩺': 'stethoscope', '🔔': 'bell', '📣': 'megaphone', '📢': 'megaphone', '♟': 'chesspiece', '🐷': 'piggybank', '⌚': 'watch', '👢': 'boots',
    '🧥': 'sweater', '🍱': 'lunchbox', '🍳': 'pan', '🍲': 'pot', '🧹': 'broom', '📋': 'clipboard', '📁': 'folder', '📎': 'paperclip',
    '🖌': 'paintbrush', '🎨': 'paintpalette', '📅': 'calendar', '🧭': 'compass', '🌍': 'globe', '🌎': 'globe', '🌏': 'globe', '🌐': 'globe',
    '🚁': 'helicopter', '✈️': 'airplane', '✈': 'airplane', '🛩': 'airplane', '⛵': 'boat', '🚢': 'boat', '🚀': 'rocket', '🚚': 'truck', '🚛': 'truck',
    '🥁': 'drum', '🪁': 'kite', '🪀': 'yoyo', '🁢': 'domino', '🪶': 'feather', '💿': 'cd', '📀': 'cd',
    '✏️': 'pencil', '✏': 'pencil', '📏': 'ruler', '📰': 'newspaper', '✉️': 'envelope', '✉': 'envelope', '📓': 'notebook',
    '🪙': 'coin', '🔑': 'key', '🕶': 'sunglasses', '👓': 'glasses', '🔦': 'flashlight', '🧣': 'scarf',
    '🧢': 'cap', '🛍': 'bag', '🧼': 'soap', '📺': 'remote', '🫗': 'pitcher',
    '👕': 'tshirt', '🧤': 'glove', '🧩': 'puzzle', '🪆': 'doll', '🤖': 'robot', '🚂': 'train', '🚃': 'train', '☂': 'umbrella', '🌂': 'umbrella',
    '🎒': 'backpack', '🧺': 'basket', '🧽': 'sponge', '🪥': 'toothbrush', '🧻': 'toiletroll', '🫙': 'jar', '🥏': 'frisbee', '🥣': 'bowl', '🥛': 'milkcarton',
    '🕰': 'clock', '⏰': 'clock', '🍃': 'leaf', '🍂': 'leaf', '🍁': 'leaf', '🪨': 'stone', '🌸': 'flower', '🌼': 'flower', '🌷': 'flower', '🐚': 'shell', '👑': 'crown', '🎀': 'bow', '🖊': 'marker',
    '🏰': 'castle', '🐰': 'plushbunny', '🐱': 'plushcat', '🐶': 'plushdog', '🎭': 'mask', '🎉': 'partyhat', '🔭': 'telescope', '📷': 'camera',
    '🎸': 'guitar', '🎹': 'piano', '🎤': 'microphone', '🎧': 'headphones', '⚾': 'baseball', '🏓': 'pingpong', '🥽': 'goggles', '🛼': 'rollerskate', '⛑': 'helmet',
    '🧮': 'abacus', '⏳': 'hourglass', '⌛': 'hourglass', '🏆': 'trophy', '🏅': 'medal', '🥇': 'medal', '🫖': 'teapot', '🧃': 'juicebox',
    '🍪': 'cookie', '🧁': 'cupcake', '🍩': 'donut', '🥕': 'carrot', '🍓': 'strawberry', '🍉': 'watermelon', '🩳': 'shorts', '🪞': 'mirror', '🩹': 'bandaid',
    '💡': 'lamp', '🪴': 'plant', '🎮': 'controller', '🗺': 'map', '🌰': 'acorn', '🌲': 'pinecone', '🔖': 'bookmark',
    '🔬': 'microscope', '🪃': 'boomerang', '🍴': 'fork', '🍞': 'bread', '🥪': 'sandwich', '🧀': 'cheese',
    '🍕': 'pizza', '🍇': 'grapes', '🍐': 'pear', '🍋': 'lemon', '🛏': 'bed', '🛋': 'sofa',
    '🪑': 'chair', '🛁': 'bathtub', '⏰': 'alarmclock', '📱': 'tablet', '📿': 'necklace', '👛': 'purse',
    '👗': 'dress', '👖': 'pants',
    '🧜': 'mermaid', '🧚': 'fairy', '🏎': 'racecar', '🚌': 'schoolbus', '🚒': 'firetruck',
    '🚑': 'ambulance', '🚜': 'tractor', '🧑‍🚀': 'astronaut', '🛸': 'ufo', '🛷': 'snowsled',
    '🎐': 'windchime', '🪹': 'birdhouse', '🏮': 'lantern', '🛒': 'shoppingcart', '📬': 'mailbox'
  };
  for (var e in emoji) DRAWING_EMOJI[e] = emoji[e];
})();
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
function cleanShapes(raw, max) {
  if (!Array.isArray(raw)) return null;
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
      var pts = shapePoints(r.points, 3, 10);
      if (pts) shape = { s: 'poly', points: pts };
    } else if (r.s === 'line') {
      var lpts = shapePoints(r.points, 2, 10);
      if (lpts) shape = { s: 'line', points: lpts, width: shapeNumber(r.width, 2, 8) || 4 };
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
    else if (sh.s === 'rect') grow(sh.x, sh.y, sh.x + sh.w, sh.y + sh.h);
    else sh.points.forEach(function (p) { grow(p[0], p[1], p[0], p[1]); });
  });
  return box;
}
// Draws the clean shapes in our style. To make every drawing look tidy, whatever the AI sent:
// it is centred and made big enough to fill the space, it stands on the floor, the purple outline stays
// the same thickness, and the biggest light part gets a little white shine like our hand-made drawings.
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
    var area = sh.s === 'circle' ? 3.14 * sh.r * sh.r : sh.s === 'ellipse' ? 3.14 * sh.rx * sh.ry : sh.s === 'rect' ? sh.w * sh.h : sh.s === 'poly' ? 240 : 0;
    var ink = area > 0 && area < 180 ? detailInk : mainInk;
    if (area > biggestArea && SHAPE_LIGHT.indexOf(sh.color) !== -1) { biggest = sh; biggestArea = area; }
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
var HOOT_MUSIC_VOLUME = 0.45;
var HOOT_MUSIC_DUCKED = 0.14;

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
  sparkle: { file: 'sparkle', volume: 0.5 },
  tap: { file: 'tap', volume: 0.35 },
  hop: { file: 'hop', volume: 0.6 },
  turn: { file: 'turn', volume: 0.8 },
  goPlay: { file: 'go-play', volume: 0.8 },
  warmUp: { file: 'warm-up', volume: 0.8 },
  practice: { file: 'practice', volume: 0.8 },
  tick: { file: 'tick', volume: 0.5 },
  timeUp: { file: 'time-up', volume: 0.9 },
  gotPoint: { file: ['point-jingle-1', 'point-jingle-2', 'point-jingle-3'], volume: 0.9 },
  miss: { file: ['miss-1', 'miss-2'], volume: 0.7 },
  slide: { file: 'slide', volume: 0.7 },
  // loading-screen adventure: footsteps, leaves, the swing and landing
  run: { file: ['run-1', 'run-2', 'run-3', 'run-4'], volume: 0.45 },
  rustle: { file: ['rustle-1', 'rustle-2', 'rustle-3', 'rustle-4'], volume: 0.5 },
  creak: { file: ['creak-1', 'creak-2', 'creak-3'], volume: 0.35 },
  whoosh: { file: 'slide', volume: 0.12 },
  land: { file: 'land', volume: 0.55 },
  crunch: { file: ['crunch-1', 'crunch-2', 'crunch-3', 'crunch-4'], volume: 0.45 },
  ladder: { file: ['ladder-1', 'ladder-2'], volume: 0.45 },
  splash: { file: 'splash', volume: 0.7 },
  paddle: { file: 'paddle', volume: 0.45 },
  meow: { file: ['meow-1', 'meow-2'], volume: 0.6 },
  crackle: { file: 'crackle', volume: 0.7 },
  ouch: { file: 'ouch', volume: 0.6 },
  hiss: { file: 'hiss', volume: 0.5 },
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
