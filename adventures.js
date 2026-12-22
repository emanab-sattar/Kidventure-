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

  if (imageBase64) {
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

      var data = await response.json();

      if (response.status === 401) {
        return { ok: false, error: data.error || 'Your session expired. Please log in again!' };
      }

      if (response.ok && data.ok) {
        var parsed = parseAiJson(data.text);
        return { ok: true, data: parsed, voiceTokens: data.voiceTokens && typeof data.voiceTokens === 'object' && !Array.isArray(data.voiceTokens) ? data.voiceTokens : {} };
      }

      // If safety blocked it, stop right away and show the safety message
      if (data.blocked) {
        return { ok: false, error: data.error || 'That idea could not be used.' };
      }

      // If it was a temporary server/rate-limit error on attempt 1, wait 1.2s and retry once
      if (attempt === 1) {
        await new Promise(function (resolve) { setTimeout(resolve, 1200); });
      } else {
        return { ok: false, error: data.error || 'Something went wrong. Please try again!' };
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
      cropX = Math.floor(xmin * width);
      cropY = Math.floor(ymin * height);
      cropW = Math.floor((xmax - xmin) * width);
      cropH = Math.floor((ymax - ymin) * height);
    }
  }

  if (cropW < 20 || cropH < 20) {
    cropX = 0;
    cropY = 0;
    cropW = width;
    cropH = height;
  }

  var canvas = document.createElement('canvas');
  canvas.width = cropW;
  canvas.height = cropH;
  var ctx = canvas.getContext('2d');
  ctx.drawImage(img, cropX, cropY, cropW, cropH, 0, 0, cropW, cropH);

  var dataUrl = canvas.toDataURL('image/jpeg', 0.85);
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
      'Look at this image for a children offline play website. ' +
      'People in the photo were already covered on the device with plain flat purple patches. The patches are fine and are not objects. ' +
      '1) Check if it has personal info (any person, face, body, or hand that is still visible and not covered, ID cards, phone numbers, addresses, school logos) or unsafe items (weapons, knives, alcohol, chemicals). If any person still shows, set "safe" to false. ' +
      '2) List up to 5 everyday household objects or craft materials you see. If none are visible, set "objects" to []. ' +
      '3) Give one box [ymin, xmin, ymax, xmax] with numbers from 0 to 1000 covering the main objects. ' +
      'Reply with ONLY valid JSON: ' +
      '{"safe": true, "reason": "", "objects": ["item1", "item2"], "box": [100, 100, 900, 900]}';

    var aiResult = await askKidventureAI(identifyPrompt, '', fullBase64, 'image/jpeg');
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

    if (!info || !info.objects || info.objects.length === 0) {
      return {
        ok: false,
        error: 'We could not spot any everyday objects in that photo. Please try a clearer picture!'
      };
    }

    var croppedBase64 = makeJpegBase64(img, info.box);
    return {
      ok: true,
      objects: info.objects,
      croppedBase64: croppedBase64,
      box: Array.isArray(info.box) && info.box.length === 4 ? info.box : null,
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

    if (!firstCroppedBase64 && result.croppedBase64) {
      firstCroppedBase64 = result.croppedBase64;
      firstBox = result.box || null;
      firstMimeType = result.mimeType;
    }
  }

  return {
    ok: true,
    objects: allObjects,
    croppedBase64: firstCroppedBase64,
    firstBox: firstBox,
    mimeType: firstMimeType
  };
}

// Returns clear developmental and difficulty criteria for each Kidventure age group
function getAgeCriteria(ageGroup) {
  if (ageGroup === '9-10') {
    return (
      'Age 9-10 (Clever Builders): Require 2- to 3-step planning, logical deduction, memory chains, or solving a real constraint ' +
      '(limited moves, limited items, secret rules, or strict balance). Include a meaningful risk-reward choice or penalty for guessing wrong—never a babyish or repetitive task.'
    );
  }
  if (ageGroup === '11-12') {
    return (
      'Age 11-12 (Master Solvers): Require multi-step strategy, deduction/bluffing, resource limits, or engineering trade-offs ' +
      '(e.g., speed vs. precision, risk vs. safety, fewer guesses for bigger rewards). Add a real setback rule when a player misses and rounds that noticeably escalate.'
    );
  }
  if (ageGroup === '6-12') {
    return (
      'Age 6-12 (Mixed Crew): Build a sharp core challenge that younger kids can follow (clear clue, memory, or balance move) ' +
      'plus a built-in harder rule or stricter limit for older players (extra constraint, fewer tries, or secret twist) so everyone is genuinely challenged.'
    );
  }
  return (
    'Age 6-8 (Early Explorers): Focus on real bite-sized challenges—spotting sneaky changes, remembering a short sequence, guessing from clues, careful balancing, or copying a tricky pattern—with a clear miss rule so it feels like a real game, not just a pretend action.'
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
function cleanGameAnimation(rawItems, sceneLists, isTextSafe) {
  if (!Array.isArray(rawItems) || !Array.isArray(sceneLists)) return null;
  var textOk = typeof isTextSafe === 'function' ? isTextSafe : function () { return true; };

  var items = [];
  var ids = { player: true };
  for (var i = 0; i < rawItems.length && items.length < MAX_ANIMATION_ITEMS; i++) {
    var a = rawItems[i] || {};
    var id = typeof a.id === 'string' ? a.id.trim().slice(0, 24) : '';
    if (!id || ids[id] || ANIMATION_RESERVED_IDS.indexOf(id) !== -1) continue;
    var name = typeof a.name === 'string' ? a.name.slice(0, 30) : '';
    if (name && !textOk(name)) continue;
    var item = { id: id, look: 'emoji', name: name, hidden: a.hidden === true };
    var drawing = a.look === 'cup' ? '' : pickDrawing(a); // our own cartoon drawing of the object, when we have one
    if (a.look === 'cup') {
      item.look = 'cup';
      item.color = ANIMATION_CUP_COLORS[a.color] || ANIMATION_CUP_COLORS.blue;
    } else if (drawing) {
      item.look = 'drawing';
      item.drawing = drawing;
    } else if (cleanShapes(a.shapes)) {
      item.look = 'shapes'; // any other object: drawn from the AI's simple shapes, in our style
      item.shapes = cleanShapes(a.shapes);
    } else if (isSafeAnimationEmoji(a.emoji)) {
      item.emoji = a.emoji;
    } else {
      continue; // unknown or unsafe picture: leave it out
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
  ball: '<circle cx="50" cy="56" r="38" fill="#FFE58F" ' + DRAW_INK + '/>' +
    '<path d="M50 18c-14 12-14 64 0 76M50 18c14 12 14 64 0 76" fill="none" ' + DRAW_INK + '/><path d="M13 48h74" ' + DRAW_INK + '/>' +
    '<path d="M50 18a38 38 0 0 1 27 11L50 56z" fill="#F8B9D5" opacity=".8"/><path d="M50 94a38 38 0 0 1-27-11L50 56z" fill="#A9D9FA" opacity=".8"/>' +
    '<path d="M30 32q6-8 14-10" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>',
  book: '<path d="M14 26l36 8v60l-36-8z" fill="#A9D9FA" ' + DRAW_INK + '/><path d="M86 26l-36 8v60l36-8z" fill="#7FB7EE" ' + DRAW_INK + '/>' +
    '<path d="M20 34l24 5M20 44l24 5M20 54l18 4" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M60 52l14-3v14l-14 3z" fill="#FFE58F" stroke="#514168" stroke-width="2.6" stroke-linejoin="round"/>',
  spoon: DRAW_SHADOW + '<path d="M45 90l3-44h6l3 44q0 5-6 5t-6-5z" fill="#DCC6F5" ' + DRAW_INK + '/>' +
    '<ellipse cx="51" cy="28" rx="16" ry="21" fill="#DCC6F5" ' + DRAW_INK + '/><ellipse cx="51" cy="29" rx="9" ry="13" fill="#C7B3EC"/>' +
    '<path d="M42 20q3-6 8-7" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/><path d="M51 58v26" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity=".8"/>',
  bowl: DRAW_SHADOW + '<path d="M10 46h80c0 26-18 46-40 46S10 72 10 46z" fill="#A7E8C6" ' + DRAW_INK + '/>' +
    '<ellipse cx="50" cy="46" rx="40" ry="8" fill="#D8F5E6" ' + DRAW_INK + '/><path d="M24 62q6 14 20 20" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>',
  plate: DRAW_SHADOW + '<ellipse cx="50" cy="76" rx="45" ry="17" fill="#FFFFFF" ' + DRAW_INK + '/><ellipse cx="50" cy="74" rx="29" ry="9" fill="#F4F0FB" stroke="#C7C1DA" stroke-width="3"/>' +
    '<path d="M10 76q0 12 40 17q40-5 40-17" fill="none" stroke="#A9D9FA" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M18 70q4-7 14-10" fill="none" stroke="#DCC6F5" stroke-width="4" stroke-linecap="round"/><circle cx="76" cy="66" r="2.6" fill="#F8B9D5"/><circle cx="82" cy="72" r="2" fill="#F8B9D5"/>',
  pillow: DRAW_SHADOW + '<path d="M12 42q-4-14 10-14q28 4 56 0q14 0 10 14q-4 18 0 36q4 14-10 14q-28-4-56 0q-14 0-10-14q4-18 0-36z" fill="#DCC6F5" ' + DRAW_INK + '/>' +
    '<path d="M50 52c-4-5-12-1-7 6l7 7 7-7c5-7-3-11-7-6z" fill="#F8B9D5" stroke="#514168" stroke-width="2.6"/>',
  teddy: DRAW_SHADOW + '<circle cx="28" cy="20" r="9" fill="#D9A066" ' + DRAW_INK + '/><circle cx="72" cy="20" r="9" fill="#D9A066" ' + DRAW_INK + '/>' +
    '<ellipse cx="50" cy="74" rx="26" ry="22" fill="#D9A066" ' + DRAW_INK + '/><ellipse cx="50" cy="76" rx="13" ry="12" fill="#F2D2A9"/>' +
    '<circle cx="50" cy="36" r="22" fill="#D9A066" ' + DRAW_INK + '/><ellipse cx="50" cy="44" rx="10" ry="7" fill="#F2D2A9"/>' +
    '<circle cx="42" cy="33" r="3" fill="#514168"/><circle cx="58" cy="33" r="3" fill="#514168"/><circle cx="50" cy="41" r="3.4" fill="#514168"/>' +
    '<path d="M46 47q4 3 8 0" fill="none" stroke="#514168" stroke-width="2.6" stroke-linecap="round"/><path d="M42 58l8 5 8-5-8-4z" fill="#FF8CB8" stroke="#514168" stroke-width="2.4" stroke-linejoin="round"/>',
  block: DRAW_SHADOW + '<path d="M18 36l32-14 32 14v42L50 94 18 78z" fill="#FFD8BC" ' + DRAW_INK + '/><path d="M18 36l32 14 32-14M50 50v44" fill="none" ' + DRAW_INK + '/>' +
    '<path d="M18 36l32-14 32 14-32 14z" fill="#FFE58F" ' + DRAW_INK + '/>' +
    '<text x="34" y="78" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="22" fill="#FF8C5A">A</text>' +
    '<text x="66" y="78" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="22" fill="#7FB7EE">B</text>',
  brick: DRAW_SHADOW + '<rect x="12" y="46" width="76" height="46" rx="5" fill="#FF9F9F" ' + DRAW_INK + '/>' +
    [24, 50, 76].map(function (x) { return '<rect x="' + (x - 9) + '" y="32" width="18" height="14" rx="4" fill="#FFB8B8" ' + DRAW_INK + '/>'; }).join('') +
    '<path d="M20 58v24" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity=".7"/>',
  paper: DRAW_SHADOW + '<path d="M22 10h40l18 18v66H22z" fill="#FFFFFF" ' + DRAW_INK + '/><path d="M62 10v18h18" fill="#F0ECF8" ' + DRAW_INK + '/>' +
    '<path d="M32 42h36M32 54h36M32 66h36M32 78h24" stroke="#C7C1DA" stroke-width="4" stroke-linecap="round"/>',
  paperball: DRAW_SHADOW + '<path d="M50 22l18 6 14 16-2 22-14 18-20 6-18-8-10-18 2-20 12-16z" fill="#FFFFFF" ' + DRAW_INK + '/>' +
    '<path d="M36 34l14 14 18-20M50 48l-6 22 22 4M28 56l16 14M50 48l30-4" fill="none" stroke="#C7C1DA" stroke-width="3" stroke-linejoin="round"/>',
  box: DRAW_SHADOW + '<path d="M14 40h72v52H14z" fill="#E8B87A" ' + DRAW_INK + '/><path d="M14 40l-8-14h34l10 14M86 40l8-14H60L50 40" fill="#D9A066" ' + DRAW_INK + '/>' +
    '<path d="M44 40v20h12V40" fill="#F2D2A9" stroke="#514168" stroke-width="3"/><path d="M26 76h18" stroke="#B87A3A" stroke-width="4" stroke-linecap="round"/>',
  bottle: DRAW_SHADOW + '<rect x="40" y="6" width="20" height="12" rx="3" fill="#7FB7EE" ' + DRAW_INK + '/>' +
    '<path d="M42 18h16v8c10 4 14 12 14 22v40c0 4-3 6-6 6H34c-3 0-6-2-6-6V48c0-10 4-18 14-22z" fill="#D7EEFC" ' + DRAW_INK + '/>' +
    '<path d="M28 54h44v20H28z" fill="#A7E8C6" ' + DRAW_INK + '/><path d="M36 34q-4 6-4 14" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>',
  toycar: '<ellipse cx="50" cy="94" rx="42" ry="4" fill="#514168" opacity=".15"/><path d="M8 78V60q0-6 6-8l12-2 12-18h28l12 18 8 2q6 2 6 8v18z" fill="#FF9F9F" ' + DRAW_INK + '/>' +
    '<path d="M42 38h10v14H32zM58 38h8l8 14H58z" fill="#D7EEFC" stroke="#514168" stroke-width="3" stroke-linejoin="round"/>' +
    '<circle cx="28" cy="80" r="10" fill="#6F6A86" ' + DRAW_INK + '/><circle cx="72" cy="80" r="10" fill="#6F6A86" ' + DRAW_INK + '/><circle cx="28" cy="80" r="3.4" fill="#FFFFFF"/><circle cx="72" cy="80" r="3.4" fill="#FFFFFF"/>' +
    '<circle cx="88" cy="62" r="3" fill="#FFE58F"/>',
  crayon: DRAW_SHADOW + '<path d="M38 92V34h24v58z" fill="#A7E8C6" ' + DRAW_INK + '/><path d="M38 34l6-18q6-8 12 0l6 18z" fill="#6CC46A" ' + DRAW_INK + '/>' +
    '<path d="M38 50h24M38 76h24" stroke="#514168" stroke-width="3"/><path d="M42 58h16v10H42z" fill="#FFFFFF" opacity=".7"/>',
  shoe: '<ellipse cx="50" cy="94" rx="44" ry="4" fill="#514168" opacity=".15"/><path d="M8 88V60q0-6 6-6h20q6 0 10 8l10 12q8 4 24 6q14 2 14 10z" fill="#A9D9FA" ' + DRAW_INK + '/>' +
    '<path d="M8 82h84v8H8z" fill="#FFFFFF" ' + DRAW_INK + '/><path d="M40 62l8-4M46 68l8-4M52 74l8-4" stroke="#FFFFFF" stroke-width="3.4" stroke-linecap="round"/>',
  hat: DRAW_SHADOW + '<ellipse cx="50" cy="82" rx="44" ry="10" fill="#FFE58F" ' + DRAW_INK + '/><path d="M24 80c0-34 10-46 26-46s26 12 26 46z" fill="#FFE58F" ' + DRAW_INK + '/>' +
    '<path d="M25 70q25 8 50 0v8q-25 8-50 0z" fill="#FF8CB8" stroke="#514168" stroke-width="3"/>',
  towel: DRAW_SHADOW + '<path d="M16 30h68v62H16z" fill="#A7E8C6" ' + DRAW_INK + '/><path d="M16 30q34-14 68 0" fill="#D8F5E6" ' + DRAW_INK + '/>' +
    '<path d="M16 76h68M16 84h68" stroke="#FFFFFF" stroke-width="4"/>',
  duck: DRAW_SHADOW + '<path d="M14 66q0-14 18-14h14q2-10 8-16q-12-10 0-22q14-10 24 4q6 10-2 18q14 2 14 20q0 26-40 26q-36 0-36-16z" fill="#FFE58F" ' + DRAW_INK + '/>' +
    '<path d="M80 26l14 4-14 6z" fill="#FF9F45" ' + DRAW_INK + '/><circle cx="70" cy="24" r="3.4" fill="#514168"/>' +
    '<path d="M34 66q14 10 30 0" fill="none" stroke="#F2B640" stroke-width="5" stroke-linecap="round"/>',
  cards: DRAW_SHADOW + '<rect x="16" y="22" width="44" height="64" rx="6" fill="#FFFFFF" transform="rotate(-10 38 54)" ' + DRAW_INK + '/>' +
    '<rect x="42" y="24" width="44" height="64" rx="6" fill="#FFFFFF" transform="rotate(8 64 56)" ' + DRAW_INK + '/>' +
    '<path d="M64 52c-4-6-14-2-8 6l8 8 8-8c6-8-4-12-8-6z" fill="#FF6B9A" stroke="#514168" stroke-width="2.4"/><path d="M28 48l6-8 6 8-6 8z" fill="#7FB7EE" stroke="#514168" stroke-width="2.4" stroke-linejoin="round"/>',
  dice: DRAW_SHADOW + '<rect x="18" y="28" width="64" height="64" rx="12" fill="#FFFFFF" ' + DRAW_INK + '/>' +
    '<circle cx="34" cy="44" r="6" fill="#FF6B9A"/><circle cx="50" cy="60" r="6" fill="#FF6B9A"/><circle cx="66" cy="76" r="6" fill="#FF6B9A"/>',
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
  dinosaur: DRAW_SHADOW + '<path d="M10 70q14-4 24-14q6-30 30-30q18 0 22 14q2 10-8 12h-10q2 20-6 30v10h-10v-8h-8v8H34v-12q-14 0-24-10z" fill="#A7E8C6" ' + DRAW_INK + '/>' +
    '<circle cx="74" cy="36" r="3.4" fill="#514168"/><path d="M40 30l4-8 6 6 4-8 6 6" fill="none" stroke="#6CC46A" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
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
  paperball: ['paper ball', 'crumpled'], paper: ['paper', 'sheet', 'sticky note', 'ورق'], box: ['box', 'carton', 'صندوق', 'علبة'],
  bottle: ['bottle', 'زجاجة', 'قنينة'], toycar: ['toy car', 'car', 'truck', 'سيارة'], crayon: ['crayon', 'marker', 'تلوين'],
  shoe: ['shoe', 'slipper', 'sneaker', 'حذاء'], hat: ['hat', 'cap', 'قبعة'], towel: ['towel', 'cloth', 'napkin', 'منشفة'],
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
    doll: S + '<path d="M34 94l4-40h24l4 40z" fill="#F8B9D5" ' + I + '/><circle cx="50" cy="34" r="18" fill="#F2D2A9" ' + I + '/>' +
      '<path d="M32 34q0-20 18-20t18 20q-4-10-18-10t-18 10z" fill="#B5651D" ' + I + '/><circle cx="44" cy="36" r="2.6" fill="#514168"/><circle cx="56" cy="36" r="2.6" fill="#514168"/>' +
      '<path d="M45 43q5 4 10 0" fill="none" stroke="#514168" stroke-width="2.4" stroke-linecap="round"/><path d="M36 70h28" stroke="#FFFFFF" stroke-width="4"/>',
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
    sponge: S + '<path d="M14 54q0-10 10-10h52q10 0 10 10v28q0 10-10 10H24q-10 0-10-10z" fill="#FFE58F" ' + I + '/><path d="M14 56h72v-2q0-10-10-10H24q-10 0-10 10z" fill="#A7E8C6" ' + I + '/>' +
      '<circle cx="30" cy="72" r="3" fill="#F2B640"/><circle cx="52" cy="80" r="3.6" fill="#F2B640"/><circle cx="70" cy="68" r="2.6" fill="#F2B640"/>',
    toothbrush: S + '<path d="M10 82q0-8 8-8h50l4 6v4l-4 6H18q-8 0-8-8z" fill="#A9D9FA" ' + I + '/><rect x="66" y="70" width="24" height="12" rx="5" fill="#FFFFFF" ' + I + '/>' +
      '<path d="M70 70v-12M76 70v-14M82 70v-14M88 70v-12" stroke="#FF8CB8" stroke-width="4.4" stroke-linecap="round"/><path d="M70 60h18" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity=".7"/>' +
      '<path d="M20 79h28" stroke="#FFFFFF" stroke-width="3.6" stroke-linecap="round"/><circle cx="56" cy="82" r="3.4" fill="#7FB7EE"/>',
    comb: S + [16, 25, 34, 43, 52, 61, 70, 79].map(function (x) { return '<rect x="' + (x - 3) + '" y="58" width="7" height="32" rx="3.5" fill="#F8B9D5" ' + I + '/>'; }).join('') +
      '<path d="M8 60q0-12 12-12h60q12 0 12 12v4H8z" fill="#FF8CB8" ' + I + '/><path d="M18 54h40" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity=".8"/>',
    hairbrush: S + '<rect x="44" y="50" width="12" height="44" rx="6" fill="#DCC6F5" ' + I + '/><ellipse cx="50" cy="30" rx="24" ry="24" fill="#F8B9D5" ' + I + '/>' +
      '<g fill="#514168"><circle cx="42" cy="22" r="2"/><circle cx="50" cy="18" r="2"/><circle cx="58" cy="22" r="2"/><circle cx="42" cy="34" r="2"/><circle cx="50" cy="30" r="2"/><circle cx="58" cy="34" r="2"/><circle cx="50" cy="42" r="2"/></g>',
    tissuebox: S + '<rect x="14" y="46" width="72" height="46" rx="6" fill="#A9D9FA" ' + I + '/><ellipse cx="50" cy="52" rx="18" ry="4" fill="#7FB7EE"/>' +
      '<path d="M40 52q-4-20 8-28q4 14 12 8q2 12-6 20z" fill="#FFFFFF" ' + I + '/><path d="M24 74q8-6 16 0t16 0t16 0" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>',
    toiletroll: S + '<rect x="24" y="30" width="52" height="62" rx="8" fill="#FFFFFF" ' + I + '/><ellipse cx="50" cy="32" rx="26" ry="9" fill="#FFFFFF" ' + I + '/>' +
      '<ellipse cx="50" cy="32" rx="9" ry="3.6" fill="#D9A066" stroke="#514168" stroke-width="2.6"/><path d="M76 60v20" stroke="#C7C1DA" stroke-width="3"/>',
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
    bow: S + '<path d="M50 54L14 30v48zM50 54l36-24v48z" fill="#FF8CB8" ' + I + '/><path d="M50 54l-12 38M50 54l12 38" ' + I + '/><circle cx="50" cy="54" r="9" fill="#F8B9D5" ' + I + '/>'
  };
  for (var k in more) ANIMATION_DRAWINGS[k] = more[k];
  ANIMATION_DRAWING_NAMES = Object.keys(ANIMATION_DRAWINGS);
  var words = {
    tshirt: ['t-shirt', 'tshirt', 'shirt', 'قميص'], glove: ['glove', 'mitten', 'قفاز'], puzzle: ['puzzle', 'بازل', 'أحجية'],
    doll: ['doll', 'دمية'], robot: ['robot', 'روبوت'], train: ['train', 'قطار'], umbrella: ['umbrella', 'مظلة'],
    backpack: ['backpack', 'school bag', 'bag', 'حقيبة'], basket: ['basket', 'سلة'], sponge: ['sponge', 'إسفنج'],
    toothbrush: ['toothbrush', 'فرشاة أسنان'], comb: ['comb', 'مشط'], hairbrush: ['hairbrush', 'hair brush', 'brush', 'فرشاة'],
    tissuebox: ['tissue', 'مناديل'], toiletroll: ['toilet roll', 'toilet paper', 'paper roll', 'roll'], eggcarton: ['egg carton', 'egg box', 'كرتونة بيض'],
    jar: ['jar', 'برطمان'], lid: ['lid', 'غطاء'], hoop: ['hoop', 'hula', 'طوق'], frisbee: ['frisbee', 'flying disc'],
    cereal: ['cereal', 'حبوب'], milkcarton: ['milk', 'حليب'], clock: ['clock', 'ساعة'], leaf: ['leaf', 'leaves', 'ورقة شجر'],
    stone: ['stone', 'rock', 'pebble', 'حجر'], flower: ['flower', 'وردة', 'زهرة'], shell: ['shell', 'صدفة'], crown: ['crown', 'تاج'],
    button: ['button', 'زر'], marker: ['marker', 'felt pen', 'قلم'], bow: ['bow', 'ribbon', 'شريطة']
  };
  // put these first, so "toilet roll" wins over "paper" and "hairbrush" over "brush"
  var merged = {};
  for (var w in words) merged[w] = words[w];
  for (var old in DRAWING_WORDS) if (!merged[old]) merged[old] = DRAWING_WORDS[old];
  merged.crayon = ['crayon'];
  DRAWING_WORDS = merged;
  var emoji = { '👕': 'tshirt', '🧤': 'glove', '🧩': 'puzzle', '🪆': 'doll', '🤖': 'robot', '🚂': 'train', '🚃': 'train', '☂': 'umbrella', '🌂': 'umbrella',
    '🎒': 'backpack', '🧺': 'basket', '🧽': 'sponge', '🪥': 'toothbrush', '🧻': 'toiletroll', '🫙': 'jar', '🥏': 'frisbee', '🥣': 'bowl', '🥛': 'milkcarton',
    '🕰': 'clock', '⏰': 'clock', '🍃': 'leaf', '🍂': 'leaf', '🍁': 'leaf', '🪨': 'stone', '🌸': 'flower', '🌼': 'flower', '🌷': 'flower', '🐚': 'shell', '👑': 'crown', '🎀': 'bow', '🖊': 'marker' };
  for (var e in emoji) DRAWING_EMOJI[e] = emoji[e];
})();
// Picks the drawing for one item: the AI's choice, then its name, then its emoji. '' means no drawing fits.
function pickDrawing(raw) {
  if (typeof raw.drawing === 'string' && ANIMATION_DRAWINGS[raw.drawing] !== undefined) return raw.drawing;
  var name = typeof raw.name === 'string' ? raw.name.toLowerCase() : '';
  if (name) {
    for (var key in DRAWING_WORDS) {
      for (var w = 0; w < DRAWING_WORDS[key].length; w++) {
        var word = DRAWING_WORDS[key][w];
        if (/[a-z]/.test(word) ? new RegExp('\\b' + word + '(e?s)?\\b').test(name) : name.indexOf(word) !== -1) return key;
      }
    }
  }
  if (typeof raw.emoji === 'string') {
    var clean = raw.emoji.replace(/\uFE0F/g, '');
    if (DRAWING_EMOJI[clean]) return DRAWING_EMOJI[clean];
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
  var scale = Math.min(84 / w, 84 / h, 6);                 // fill the space (even a tiny lid the AI drew small grows to a nice size)
  var dx = 50 - (box[0] + w / 2) * scale, dy = 94 - box[3] * scale; // centred, standing on the floor
  var mainInk = 'stroke="#514168" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"';
  var detailInk = 'stroke="#514168" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"';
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
    { piece: 'clock', right: 21, top: 13, width: 6 },
    { piece: 'frame', right: 17, top: 27, width: 9 },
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
    var slotW = 58 / Math.max(1, itemCount);
    var baseW = Math.min(18, Math.max(11, slotW * 0.88));
    var cupW = Math.min(20, baseW * 1.12);
    var x = 37 + 58 * (itemIndex + 0.5) / itemCount;
    return actor.look === 'cup'
      ? { x: x, y: 87, w: cupW, h: cupW * 1.48 }
      : { x: x, y: 88, w: baseW, h: baseW * 1.48 };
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
    if (!instant && typeof playHootSound === 'function') playHootSound(action.do);
    var id = who(action.actor);
    var m = model[id];
    var targetId = who(action.target);
    var t = action.target ? model[targetId] : null;
    switch (action.do) {
      case 'appear':
        return animateTo(id, [{ hidden: false, s: 0.3 }, { hidden: false, s: 1.15 }, { hidden: false, s: 1 }], 500, instant);
      case 'hide':
        return animateTo(id, [{ hidden: true, s: 0.4 }], 400, instant);
      case 'moveTo': {
        var other = model[who(action.to)];
        return animateTo(id, [{ x: Math.max(5, Math.min(95, other.x + (m.x < other.x ? -9 : 9))) }], 700, instant);
      }
      case 'cover': {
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
        if (m.hidden) { m.hidden = false; draw(id); }
        await animateTo(id, [{ x: (m.x + t.x) / 2, y: t.y - t.h - 22, r: 180 }, { x: t.x, y: t.y - t.h * 0.6, r: 360 }], 800, instant);
        m.r = 0;
        return animateTo(id, [{ x: Math.min(t.x + 6, 95), y: 96 }], 350, instant);
      case 'stack':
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
