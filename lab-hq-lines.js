// ===================================================================
// Hoot's Big Lab: every sentence in Hoot's speech bubble and the room instructions (and the names they use).
// They are written (not spoken), and kept here in one place so they are easy to change.
// Plain data and small functions only: nothing here touches the page.
// ===================================================================

// ----- names -----
var HQ_PAINT_NAMES = {
  red: 'red', yellow: 'yellow', blue: 'blue', white: 'white', orange: 'orange', purple: 'purple', green: 'green',
  pink: 'pink', sky: 'light blue', cream: 'cream', brown: 'brown', mint: 'mint green', peach: 'peach',
  lavender: 'lavender', muddy: 'a muddy colour'
};
var HQ_BOTTLES = ['red', 'yellow', 'blue', 'white'];
// the colours, in A to Z order, joined with "+"
var HQ_MIXES = {
  'red+yellow': 'orange', 'blue+red': 'purple', 'blue+yellow': 'green', 'red+white': 'pink', 'blue+white': 'sky',
  'white+yellow': 'cream', 'blue+red+yellow': 'brown', 'blue+white+yellow': 'mint', 'red+white+yellow': 'peach',
  'blue+red+white': 'lavender'
};
// Each recipe: the colours to mix, then maybe heat and stir. It makes one of our ready drawings.
var HQ_RECIPES = [
  { mix: ['red', 'yellow'], color: 'orange', makes: 'ball', name: 'a bouncy ball' },
  { mix: ['blue', 'yellow'], color: 'green', makes: 'dinosaur', name: 'a little dinosaur' },
  { mix: ['blue', 'red'], color: 'purple', heat: true, makes: 'yarn', name: 'a ball of yarn' },
  { mix: ['red', 'white'], color: 'pink', stir: true, makes: 'teddy', name: 'a teddy bear' },
  { mix: ['blue', 'white'], color: 'sky', heat: true, stir: true, makes: 'duck', name: 'a rubber duck' },
  { mix: ['blue', 'red', 'yellow'], color: 'brown', stir: true, makes: 'block', name: 'a toy block' },
  { mix: ['blue', 'white', 'yellow'], color: 'mint', heat: true, stir: true, makes: 'apple', name: 'a crunchy apple' },
  { mix: ['red', 'white', 'yellow'], color: 'peach', heat: true, makes: 'cup', name: 'a teacup' },
  { mix: ['blue', 'red', 'white'], color: 'lavender', stir: true, makes: 'sock', name: 'a cosy sock' }
];
var HQ_WIRE_NAMES = ['red', 'yellow', 'green', 'blue', 'purple', 'orange'];
var HQ_GADGETS = ['robot', 'lamp', 'radio', 'fan'];
var HQ_TOYS = ['toycar', 'teddy', 'ball', 'duck', 'dinosaur', 'block', 'hat'];
var HQ_TOY_NAMES = { toycar: 'a toy car', teddy: 'a teddy bear', ball: 'a ball', duck: 'a rubber duck', dinosaur: 'a toy dinosaur', block: 'a toy block', hat: 'a party hat' };

function hqCap(text) { return text.charAt(0).toUpperCase() + text.slice(1); }

// ----- the sentences that never change -----
var HQ_SAY = {
  // what to do in each room (Hoot says it when you walk in, and again when you tap the speaker button)
  introHall: 'Welcome to my Big Lab! Walk with the arrows. Stop at a door and tap Go to go in. You can tap things in the hallway too!',
  introHallBack: 'Look at your Invention Shelf! Walk to a door and tap Go to try another room.',
  introPotion: 'Welcome to the Potion Room! Look at the recipe card. Tap the bottles to pour the colours. If the card shows a flame, turn the red knob. If it shows a spoon, stir it!',
  introWires: 'Welcome to the Wire Room! Tap a wire, then tap the socket with the same colour. When every wire is in, flip the power switch!',
  introWiresMemory: 'Wire Room memory challenge! Look at the socket colours now. They will hide soon! Then plug each wire into its colour and flip the switch.',
  introMachine: 'Welcome to the Machine Room! Look at the shapes on the belt. Tap the shape that comes next, then pull the red lever to make a toy!',
  introMemory: 'Welcome to the Memory Room! Flip two cards at a time and find the pairs that match. Try to remember where each part is!',
  // walking
  walkToDoor: 'Walk to a door, then tap Go!',
  exitSign: 'The exit is by the green sign.',
  // the hallway
  tank: ['Blub blub! Bubbles!', 'This tank is full of fizzy lab water.', 'Pop! Pop! Pop!'],
  robot: ['Beep boop! Hello, inventor!', 'I was built in the Wire Room!', 'Boop! Try the Memory Room!', 'Beep! I love the Potion Room colours!'],
  brainFull: 'Wow! The giant brain is full of brain power!',
  brainGlow: 'Zap! It glows brighter every time you solve something!',
  brainEmpty: 'This giant brain glows when you solve things. Go and try a room!',
  lightsOff: 'Lights off! Look how the tank and the brain glow!',
  lightsOn: 'Lights on!',
  teaserWrong: 'Hmm. How much does it go up or down each time?',
  teaserRight: 'Yes! That is right. A gold star! Try the next one!',
  teaserLevelUp: 'Yes! That is right. A gold star! The next puzzles are harder!',
  // the Potion Room
  peek: 'Quick, remember it!',
  needHeat: 'The colours are in! Now turn the red knob to heat it.',
  needStir: 'Now stir it with the glass stick!',
  waitRecipe: 'Wait for the next recipe!',
  sameColour: 'That colour is already in. Pick a different one!',
  finishPouring: 'Finish pouring the colours first!',
  pourThenHeat: 'Pour the colours first, then heat!',
  noHeat: 'This recipe does not need heat. Look at the card!',
  hotNowStir: 'Bubbling hot! Now stir it with the glass stick.',
  heatFirst: 'Heat it first! The flame comes before the spoon on the card.',
  noStir: 'This recipe does not need stirring. Look at the card!',
  pourThenStir: 'Pour the colours first, then stir!',
  levelHideCard: 'Level up! The card will hide soon. Remember the colour!',
  levelNoNames: 'Level up! No colour names now. Look at the colour, then heat and stir!',
  threeColours: 'Next recipe: three colours this time!',
  nextRecipe: 'Here is the next recipe!',
  flaskEmpty: 'The flask is already empty.',
  allClean: 'All clean! Start again.',
  // the Wire Room
  firstBroken: 'Oh no, this robot is broken! Can you fix the wires?',
  wiresHarder: 'Harder! Look fast, they hide sooner this time!',
  wiresHidden: 'Hidden! Now plug them in from memory.',
  lookFirst: 'Look first! The sockets hide in a moment.',
  wireFirst: 'Tap a wire on the left first!',
  allWiresIn: 'All the wires are in! Now flip the power switch.',
  nothingHappens: 'Nothing happens! Plug in every wire first.',
  // the Machine Room
  patternDone: 'The pattern is done! Pull the red lever.',
  notThatAfter: 'Not that one. What comes after that?',
  notThat: 'Not that one. Say the pattern out loud: what comes next?',
  patternComplete: 'Pattern complete! Now pull the red lever!',
  whatAfter: 'Yes! And what comes after that?',
  needPattern: 'The machine needs the whole pattern first!',
  twoMissing: 'Harder now: two shapes are missing!',
  longerPatterns: 'Level up! Longer patterns now!',
  newPattern: 'A new pattern is coming!',
  // the Memory Room
  allRemembered: 'You remembered them all! A memory medal for your shelf!',
  moreCards: 'More cards this time!',
  swapStart: 'Super hard now: when you miss, two hidden cards swap places! Watch them!',
  watchSwaps: 'Watch for the swaps!',
  match: ['A match!', 'Great memory!', 'You found a pair!'],
  swapped: 'Swap! Those two cards changed places.',
  medalLabel: 'A memory medal, from the Memory Room!'
};

// ----- sentences with a name in them (each one still comes from a short fixed list) -----
var HQ_TALK = {
  // "Red and blue make purple." (the colours always in bottle order, so each mix has one sentence)
  mixWrong: function (poured) {
    var list = HQ_BOTTLES.filter(function (c) { return poured.indexOf(c) !== -1; });
    var names = list.map(function (c) { return HQ_PAINT_NAMES[c]; });
    var said = names.length < 3 ? names.join(' and ') : names.slice(0, -1).join(', ') + ' and ' + names[names.length - 1];
    var made = HQ_MIXES[list.slice().sort().join('+')] || 'muddy';
    return hqCap(said) + ' make ' + HQ_PAINT_NAMES[made] + '. The card needs a different colour. Look at the colour wheel and try again!';
  },
  mixNowHeat: function (color) { return hqCap(HQ_PAINT_NAMES[color]) + '! Now turn the red knob to heat it up.'; },
  mixNowStir: function (color) { return hqCap(HQ_PAINT_NAMES[color]) + '! Now stir it with the glass stick.'; },
  potionMade: function (recipe) { return 'It worked! The potion made ' + recipe.name + '! It is on your Invention Shelf.'; },
  potionLabel: function (recipe) { return hqCap(recipe.name) + ', from the Potion Room!'; },
  tapSocket: function (i) { return 'Now tap the ' + HQ_WIRE_NAMES[i] + ' socket!'; },
  whereSocket: function (i) { return 'Where was the ' + HQ_WIRE_NAMES[i] + ' socket? Tap it!'; },
  zap: function (i) { return 'Zap! That one is ' + HQ_WIRE_NAMES[i] + '. Remember it!'; },
  anotherBroken: function (kind) { return 'Here comes another broken ' + kind + '!'; },
  gadgetFixed: function (kind) {
    return { robot: 'The robot is awake! Beep boop!', lamp: 'The lamp is shining!', radio: 'The radio is playing music!', fan: 'Whoosh! The fan is spinning!' }[kind] + ' You fixed it!';
  },
  gadgetLabel: function (kind) { return 'The ' + kind + ' you fixed in the Wire Room!'; },
  toyMade: function (toy) { return 'Ding! The machine made ' + HQ_TOY_NAMES[toy] + '! Great pattern thinking!'; },
  toyLabel: function (toy) { return hqCap(HQ_TOY_NAMES[toy]) + ', from the Machine Room!'; }
};
