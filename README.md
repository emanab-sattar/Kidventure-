# Kidventure

SWE 401 Software Engineering Project, Abu Dhabi University (Fall 2026)  
GitHub Repository: https://github.com/emanab-sattar/Kidventure-

## Team Members

* **Ommefarwa (1100761)** 
* **Islam El Rashid (1101604)**
* **Eman Abdul Sattar (1088952)**
  

## Problem

Children aged 6 to 12 spend too much time passively staring at screens instead of playing, building, and solving problems in the real world. Kidventure turns short screen moments into safe, real-world games and building challenges using everyday things around the house, without storing personal child data.


## Key Features

* **AI Game Inventor (`game-inventor.html`):** Children upload or take up to 3 photos of everyday objects (or type/speak ideas) to get a custom offline game made for their age group, with an option to change the rules. To keep the games fun and not boring, every prompt has a "fun test": each turn needs a surprise, a job for every player, a real choice, a big reveal moment, a fresh set-up every round, and rules that work for 1 to 8 players. It also shows one boring game and two good ones as examples, and the AI picks the best of 3 ideas. Hoot the Owl reads the game out loud with an AI voice (Gemini text-to-speech), with a speaker button on every step. **Play it with Hoot** turns the game into an interactive show: the child picks **1 player or a group of 2 to 8 players** ("Who's playing?") and chooses each player's animal from a dropdown of 12 animals (owl, bunny, fox, bear, cat, panda, frog, penguin, lion, koala, mouse, unicorn), plus a background for the cartoon: Playroom, Garden or Starry Night, each with its own background song, Hoot leads a warm-up wiggle, everyone gets ready together, Hoot walks through one practice round with no points, then players take turns with their real objects while the screen only keeps score (a **Show Me How** button replays the cartoon) ("Player 2's turn!", "Player 3's turn!" and so on). The scoreboard is Hoot's Tree: each point makes the player's animal climb a rose-vine tree toward a trophy (a black cat on the treetop looks worried when a player misses), and the first to 3 points gets a winner banner under the cartoon. Every turn has a timer (the time the AI picked for the game, or 30 seconds), changed by the level. Hoot hosts it like a kids' TV show in an original style (asks questions, waits for answers, counts together, celebrates). The show has background music and sound effects (free CC0 sounds from Kenney and OpenGameArt, in `sounds/`, credited in `sounds/CREDITS.md`), with on/off buttons and volume sliders for Music, Sounds and Hoot's Voice (remembered in the browser); the music gets quieter while Hoot talks. A short cartoon acts out each step with the players' avatars: Gemini writes a small animation script (actors plus actions from a fixed list), and the browser plays it, so no video has to be generated. The game's real objects are drawn in the Kidventure cartoon style (purple ink outlines, soft colours): about 60 everyday objects have ready-made drawings (sock, ball, book, cup, teddy, block, box, fruit, toothbrush, umbrella, robot, flower and more), and for any other object the AI describes it as a few simple shapes (circles, rounded boxes, outlines) with our own colours, which the browser draws in the same style: it is always centred, made big enough to see, stood on the floor, and given the same outline and a white shine as the hand-made drawings. The AI only sends numbers and colour names, never pictures or code, and every number is checked before drawing. If nothing else works, the object's emoji is shown on a round cartoon sticker. No photo is ever shown in the cartoon.
  * **Levels:** Easy (shown as a baby owl; first to 3, no penalty for a miss, extra time, Show Me How any time), Medium (first to 4, one Show Me How each) and Hard (first to 5, slide down 1 on a miss, less time, no hints, a twist from the start).
  * **Turn timer:** every game has one. Got It and Missed It stay locked until Start Timer is pressed for that turn.
  * **Streaks:** 2 points in a row give a sparkle, 3 give a rainbow, and on Hard a 3-streak earns a shield that saves the next miss.
  * **Scoreboard worlds:** the scoreboard matches the background: Hoot's Tree (Garden), a Water Slide where the winner splashes into the pool (Playroom) and a Mountain Hike with a flag at the summit (Starry Night). Same rules in every world.
  * **Teams mode:** Team vs Team, 2 to 4 teams, each with its own animal, great for classrooms ("Team 1's turn!"). VS badges sit between the teams.
  * **Finale:** confetti and a "Yay!", the winner line, and end-of-show awards (for example Longest Streak or Bounce-Back Climber). **Try This Next** makes a new game from the same objects that trains a different skill (memory, balance, counting, aim, teamwork, patience, creativity or listening).
  * **Arabic or English:** the game text, Hoot's lines and the show screens can be in Arabic (right-to-left) or English.
  * **Hoot's voice:** pick one of 8 Gemini voices on the "Who's playing?" screen and hear a sample first (remembered in the browser).
  * **Lively backgrounds:** gentle animations (swaying curtains, clock pendulum, birds, bees, clouds, shooting stars, an owl in the bushes), turned off when the device asks for reduced motion.
  * Hoot rotates many versions of each line and many kind names (Superstar, Champ, Clever Cookie and more) so he does not repeat himself.
  * **Kidventure Town:** before a background is picked, the loading screen opens in Kidventure Town (it is also the first world chip, and the error screen offers it with **Play in Kidventure Town**, so kids can still play if the game can't be made, for example with no internet). It is a bright street with a tree, a rainbow, lamps you can switch on and off, and different fairy lights on every building. A tiny button pops up over your animal when there is something to do (**Get on**, **Go in**, **Knock**, **Sit**, **Pay**...); tap it or press Up. Up with nothing to do is a jump. Knock at the **bakery** and the baker opens the door with a cake. Inside, cookies bake in the oven under a "Today's Cookies" board; every treat you pick, the baker walks over, picks it up, rings it up at the cash register (ka-ching!) and hands it to you, and it goes in the bakery bag you carry around town. After the supermarket checkout the cashier hands you a green grocery bag, which you carry too. Everything has a price on a gold coin, and an adding-up board does the sum as you pay (2 + 1 + 3 = 6 at the checkout; at the bakery it adds each treat to what you already spent), so kids practise adding. Fill a cart (with a green handle, and you can see the food in it) in the **supermarket** and the cashier scans each thing (it rides the belt, beeps, and goes in the bag, and the till adds up the coins); in the **house**, sit on the sofa, climb the stairs until the window opens, and tap the TV, lamp, goldfish, clock and the little door (a rat says hi); in the **library**, pick a book, read it in the hammock, then put it back on the shelf. Ride the bicycle, and ride the bus around town. Hoot talks very little here: the town is for playing. The town is drawn in `town.js`.
  * **The tiny button in every world:** the same button shows **Climb tree**, **Climb ladder** or **Climb mountain** (tap it and your animal climbs all the way up by itself; tapping the ladder in the picture does the same), **Swing**, **Toast**, **Go down** and **Get off**.
  * **Loading screen:** while the AI makes the game, kids play **Hoot's Adventure** (on this page it replaces Break the Bricks, which the other pages still use): their own animal climbs Hoot's tree to the trophy (Garden), climbs the ladder and whooshes down the water slide into the pool (Playroom), or hikes the trail up the mountain (Starry Night), with the black cat following. Move with the round arrow pad beside the picture or the arrow keys (tap for one step, hold to keep going): up and down to climb, left and right to run. Ride the swing in the Garden, and press **Play Tag** to play tag with the black cat: it always leaps in behind you, gives you a head start, then chases you with a meow; each 5 seconds you stay away counts as an Escape. On the mountain there is a campsite (a tent, glowing mushrooms, northern lights and a campfire with a grill): walk into the fire and your animal says "Ouch!" and hops back, and the cat hisses and jumps away too; tap the marshmallows (or press up beside the fire) to toast one golden for a few seconds, and the badge counts your marshmallows. Tap things in the picture for surprises (apples drop, the beach ball bounces, the duck squeaks, stars burst, the campfire roars, the cat says hi). Every action has its own sound: footsteps on the grass and floor, rustling leaves on the tree, a wooden ladder, crunchy gravel on the mountain, a soft whoosh on the swing, a crackling campfire, the cat's meow and hiss, an "ouch" yelp, and a splash in the pool (CC0 sounds from Kenney, plus a splash, meow, hiss, ouch, crackle, knock, car beep, shop bell, till beep and bike bell we made ourselves). It starts in the background picked for the show.
    
* **People are hidden in photos on the device (`people-cover.js`):** on both photo pages (Game Inventor and Young Inventors Lab), every camera photo and upload is checked in the browser by three small Google MediaPipe models before it is shown or sent: DeepLab v3 finds person pixels, EfficientDet-Lite0 finds whole people (also small ones far away, by looking at the photo in zoomed-in tiles) and BlazeFace finds faces. Everything found is painted over with a solid purple patch (not a light blur), and the child sees "We hid the people in your photo. Only your objects go to Hoot!". Only the covered photo is kept; the original is never stored or uploaded. A photo that is mostly a person is refused, and if the models cannot load (for example, no internet), the photo is blocked, never sent. The AI then checks the covered photo again and rejects it if a person still shows. The library and models are saved in `vendor/mediapipe` (Apache 2.0), so no other website is needed. The first photo downloads about 20 MB once; checking takes a few seconds. It can sometimes cover a pet or a doll by mistake: covering too much is safer than missing a person.
* **AI Young Inventors Lab (`young-inventors.html`, `inventors-lab.js`, `inventors-lab.css`):** Hoot gives the child an inventor mission from an animal client (for example, a penguin whose snacks slide off the iceberg). The steps are Mission, Plan, Build, Test, Show and Improve, each with a drawn, moving icon that wiggles when tapped. Kids open mystery material boxes, sketch on a sketch pad (pens, eraser, arrows, mirror, undo and stamps of their materials, plus Magic tidy, which straightens lines and snaps circles, boxes and triangles into neat shapes on the device; the drawing is never saved), build against a 5-minute timer, and count their tries in a test tracker. On the Test screen Hoot turns the build into a cartoon model (the AI gets the mission, the names of the materials used and the tidied sketch, which is kept in memory only and never saved) and acts out each try: the model tilts, wiggles, gets blown on, pushed, dropped or rings, and things stay on or fall off to match the child's result. In the Invention Show, curtains open, Hoot draws the invention, names it and gives it power dots. A twist card then asks for an improvement. Kids earn stars, XP, inventor ranks (Apprentice to Master Inventor) and badges, and every invention goes on a shelf in My Workshop (saved in this browser only). In Build Battle mode two teams build and test side by side. Up to 3 photos can be shared, with people hidden first.
* **Hoot's Adventure loading screen (`loading-adventure.js`):** the same mini adventure plays while the Game Inventor and the Young Inventors Lab wait for the AI.
* **Career Quest (`career-quest.html`):** Children pick a career (Doctor, Engineer, Astronaut, or Scientist) and play a 2-scene interactive story with branching choices and optional notes.
* **Break the Bricks! Waiting Game (`adventures.js`):** A built-in canvas mini-game that keeps kids entertained with no ads while the AI prepares a challenge (the AI Game Inventor uses Hoot's Adventure instead).
* **Adult-Managed Accounts & Safety Checks (`register.html`, `login.html`, `forgot-password.html`, `profile.html`):** Parents or educators manage accounts with 8+ character passwords and any changes to the profile are password-protected.
* **Per-User Progress & Activity History (`progress.html`):** Saves completed missions under each username (so logging out hides all saved progress), tracks five skills (Think, Create, Move, Team Up, Feel & Grow), and opens a detail popup when clicking any finished mission without saving photos or voice recordings.

## Technologies

* **HTML5, CSS3, and Plain JavaScript:** 
* **Browser Storage (`localStorage` and `sessionStorage`):** 
* **Vercel Serverless Functions (`api/generate.js`, `api/voice.js`):** 
* **Google Gemini and Groq APIs:** 
* **Gemini Text-to-Speech:** Hoot's voice. Only lines that passed the Groq safety check can be spoken (see below).

## Prerequisites

* An up-to date web browser (Google Chrome, Microsoft Edge, or Safari) with JavaScript turned on
* An internet connection (for Google Fonts: Fredoka, Nunito and Pacifico, all free under the SIL Open Font License; and for the live AI backend)
* Optional (only for camera/voice testing): permission for browser camera and microphone access

## Installation

1. Download or clone the repository: https://github.com/emanab-sattar/Kidventure-.git
  
2. Keep all HTML, CSS, and JS files together with the `images/`, `api/`, and `lib/` folders in the same project directory.

## Configuration

* **Frontend:** `adventures.js` is already set up to call the live AI endpoint at `https://kidventure-three.vercel.app/api/generate`, so no keys or code edits are needed to test the site.
* **Backend (only if deploying your own copy of `api/generate.js` on Vercel):** Add `GEMINI_API_KEY` and `GROQ_API_KEY` inside your Vercel project's **Environment Variables** settings.
* **Hoot's AI voice (`api/voice.js`):** add these Environment Variables too:
  * `VOICE_SIGNING_SECRET` (required): a long random secret of at least 32 characters, for example the output of `openssl rand -hex 32`. Without it, Hoot uses the browser's own voice instead.
  * `GEMINI_TTS_MODEL` (optional): the Gemini text-to-speech model. Defaults to `gemini-3.8-flash-tts`. Check the current model name in Google's Gemini API docs.
  * `HOOT_VOICE` (optional): one of Gemini's prebuilt voices. Defaults to `Leda` (youthful and bright). Other cheerful ones: `Puck`, `Laomedeia`, `Sadachbia`, `Fenrir`, `Zephyr`. Use `hoot-voice-test.html` (not part of the site) to compare voices first.
* **How the voice stays safe:** Gemini writes Hoot's lines for each step (`say`, `ask`, `praise`, plus `finale` and the warm-up). After the Groq output check passes, `api/generate.js` signs each line (HMAC, tied to the logged-in user, valid for 30 minutes). `api/voice.js` only turns signed lines, or Hoot's 175 fixed show lines in English and Arabic (including the backup warm-ups; most lines come in several versions so Hoot doesn't repeat the same words), into speech, so nobody can make Hoot say other text. `{player}` is only ever replaced with a fixed label from an allowlist ("Player 1" to "Player 8", "Team 1" to "Team 4", or a kind name like "Superstar", plus their Arabic versions), never a child's name. The voice name sent from the browser is only used if it is one of the 8 allowed voices. No child audio is recorded or saved; the clips stay in the browser's memory.

## How to Run

1. Open the project folder and double-click `index.html` to launch the website in your browser.

## How to Test

1. **Accounts & Logout Privacy:**
   * Open `register.html` and test invalid inputs (such as a short password or an email as a username) to confirm red error messages appear.
   * Create an account, finish any activity, then click **Log out** and open `progress.html` to confirm saved missions are hidden until you log back in.
2. **AI Game Inventor (`game-inventor.html`):**
   * Upload 1 to 3 photos (or pick the sample picture), type optional notes, and click **Create My Game**.
   * Test **Modify Game**, click **I Played This Offline!**, and check that unsafe words (like `knife`) or phone numbers are blocked.
   * Click **Let's Play!**, choose **With Friends**, pick how many players (2 to 8) and choose each player's animal from the dropdown, then **Start the Show!**. Confirm Hoot asks a question and shows "Hoot is listening...", the banner says whose turn it is, **Got It! +1** adds a point, **Missed It** passes the turn, and the first player to the goal gets the winner banner. Try **1 Player** and 5 or more players too.
   * Click the speaker next to a step on the game plan and confirm each step lights up while Hoot reads it, **Stop Hoot** stops it, and the speaker button next to a step reads just that step. If the voice service is down, Hoot should still talk using the browser's voice.
3. **AI Young Inventors Lab (`young-inventors.html`):**
   * Pick **Solo mission**, play Hoot's Adventure while the mission loads, accept the mission, open the material boxes, sketch a plan, start the build timer, record 5 tries in the test tracker, then show your invention (photo or explanation) and watch the curtains open. Try the twist card, finish the mission and check the badges and **My Workshop**. Also try **Build Battle** with two teams.
4. **Career Quest (`career-quest.html`):**
   * Pick a career, choose answers for Scene 1 and Scene 2 (with optional notes), view the mission outcome, and click **Complete Mission**.
5. **Activity History & Profile (`progress.html` & `profile.html`):**
   * On `progress.html`, click each completed mission to confirm the popup displays the full saved details.
   * On `profile.html`, test changing the nickname or avatar and deleting the account using your password.
