# Kidventure – Planned Improvements (AI Game Inventor show)

Build order, top to bottom. ✅ = built and tested (not pushed to GitHub yet).

1. ✅ **Winner confetti + "Yay!"** – confetti burst and a cheer when someone wins, together with the winner banner (no pop-up).
2. ✅ **More animated backgrounds (gentle, not overstimulating)** – already moving: fairy lights blink, moon bobs and blinks, sun spins and blinks, stars twinkle, shooting star, fireflies, clouds drift, butterfly flutters, plants/flowers/apple tree sway. To add:
   - Playroom (needs the most – it feels too still now): curtains sway clearly in a breeze with the tie-backs swinging, clock pendulum swings, picture frame sparkles, a book wiggles now and then.
   - Garden: more clouds drifting at different speeds, grass ripples, birds fly across now and then, apples bounce, a bee buzzes around the flowers.
   - Starry Night: more shooting stars (every ~8 s, random spots, sometimes two), tent flap moves, lantern flickers, an owl blinks in the bushes.
   - All gentle and slow, and switched off for "reduce motion".
3. ✅ **Easy / Medium / Hard picker**
   - Easy: first to 3, stay put on a miss, extra time, hint always offered.
   - Medium: first to 4, stay put on a miss, normal time, one hint each.
   - Hard: first to 5, **slide down 1** on a miss (never below the ground), shorter timer, no hints, harder twist from the start.
4. ✅ **Streaks** – sparkle at 2 in a row, rainbow glow at 3, a miss ends it gently; on Hard a 3-streak gives a shield against sliding down.
5. ✅ **A scoreboard world per background** – Garden: Hoot's Tree · Playroom: Water Slide (winner splashes into a pool) · Starry Night: Mountain Hike (flag at the summit). Same rules, black cat and trophy in every world.
6. ✅ **Arabic / English Hoot** – language switch for screens and voice.
7. ✅ **End-of-show awards** – a fun badge for every player (Longest streak, Best comeback, Bravest climber…). Uses Player 1–8 only.
8. ✅ **Classroom / Team mode** – Team vs Team (2 to 4 teams) for a projector or big screen, with team animals and team awards.
9. ✅ **Try this next** – after the show, Hoot suggests a new game using the **same objects**, aimed at a **different skill** (e.g. balance → memory → counting). Nothing stored.
10. ✅ **Hide people in photos on the device** – people covered in the browser before upload (Google MediaPipe, `people-cover.js`), server AI double-checks, photo rejected if it can't be done safely. Approved by the professor.
11. ✅ **Varied sweet names + no repeated lines**
    - Stop overusing "Superstar" for a solo player. Rotate many kind names, e.g. Superstar, Champ, Little Explorer, Smarty, Sunshine, Rockstar, Buddy, Brave Builder, Clever Cookie, Shooting Star – never the same one twice in a row.
    - Every Hoot line (turn, point, miss, win, warm-up…) gets more alternatives, rotated so the same sentence isn't heard again until the others are used.
    - Note: names and fixed lines are pre-approved for the voice server (lib/voice-signing.js), so new names/lines must be added there too, and new preview voice clips recorded.

12. ✅ **Hoot voice options** – pick one of 8 Gemini voices on the "Who's playing?" screen, with a "hear it" button. The voice server only accepts voices from its allowlist.

## Version 2
- Game recommendations by cognitive ability and learning differences, built on research with educational experts.
