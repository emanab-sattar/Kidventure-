# Kidventure

SWE 401 Software Engineering Project, Abu Dhabi University (Fall 2026)  
Live site: https://kidventure-three.vercel.app  
GitHub: https://github.com/emanab-sattar/Kidventure-

## Team Members

* Ommefarwa (1100761)
* Islam El Rashid (1101604)
* Eman Abdul Sattar (1088952)

## Problem

Screens are part of children's lives, but a lot of screen time leads nowhere. Kidventure does not try to lower screen time. It guides it in the right direction: children aged 6 to 12 learn something on screen, then use it in real life with everyday things at home. We never save their photos or voice recordings.

## Key Features

* **AI Game Inventor:** kids show or describe everyday objects and get a custom game to play in real life. Hoot the Owl hosts it with a cartoon, a scoreboard and a timer, for 1 to 8 players or 2 to 4 teams, in English or Arabic, on Easy, Medium or Hard.
* **AI Young Inventors Lab:** kids get a mission from an animal client, then plan, build, test, show and improve an invention. They earn badges, and two teams can play Build Battle.
* **Career Quest:** a short interactive story as a Doctor, Engineer, Astronaut or Scientist.
* **Kidventure World:** an island map with three places.
  * **Hoot's Dream Lift:** Hoot dreams of one of 10 jobs. Kids do the job, earn coins, and get an idea to try in real life. The next job opens after 12 hours.
  * **Kidventure Town:** kids spend their coins.
  * **Hoot's Big Lab:** brain games, just for fun.
* **Waiting games:** kids explore Kidventure Town or play Hoot's Adventure while the AI works.
* **Progress page:** finished missions and five skills: Think, Create, Move, Team Up, and Feel & Grow.
* **Adult-managed accounts:** a parent or educator creates and controls the account.

## Safety and Privacy

* People in photos are covered on the device before a photo is sent to the AI. If the check can't run, the photo is blocked.
* Groq checks what children type and what the AI writes. If it is busy, Cloudflare checks with the same rules.
* Hoot's AI voice can only read safety-checked game lines or our own fixed lines.
* Photos and voice recordings are never saved.

## Technologies

* HTML, CSS and plain JavaScript
* Vercel Serverless Functions
* Supabase (accounts, progress, coins and Hoot's saved voice lines)
* Google Gemini (games and Hoot's voice), Groq (safety checks) and Cloudflare Workers AI (backup for games and safety checks)
* Google MediaPipe (covers people in photos)

## How to Run

Open https://kidventure-three.vercel.app in Chrome, Edge or Safari. The camera and microphone are optional.

Opening `index.html` from a folder shows the pages, but the AI features only work on the live site or your own Vercel deployment.

## Deploy Your Own Copy

1. Clone the repository and import it into Vercel.
2. Add these Environment Variables in Vercel, then deploy:

| Name | What it is for |
|---|---|
| `GEMINI_API_KEY` | Games and Hoot's voice |
| `CLOUDFLARE_ACCOUNT_ID` | Backup for games and safety checks when Gemini or Groq is busy (optional) |
| `CLOUDFLARE_API_TOKEN` | The key for that backup (optional) |
| `GROQ_API_KEY` | Safety checks |
| `SUPABASE_URL` | Supabase project address |
| `SUPABASE_SECRET_KEY` | Checks logins on the server |
| `VOICE_SIGNING_SECRET` | Protects Hoot's voice (32 or more random characters) |

3. Put your own Supabase address and publishable key in `supabase-client.js`, and your site address in `ALLOWED_ORIGIN` in the `api/` files.

4. In the Supabase SQL Editor, run this once so Kidventure World can save coins:

```sql
alter table public.profiles add column if not exists world jsonb;
```

If Google's daily voice limit is reached, Hoot uses the browser's voice until it resets.

## How to Test

1. **Accounts:** register with a weak password and check the error. Then sign up, finish an activity and log out. Saved missions should be hidden.
2. **Game Inventor:** add a photo or use the sample, create a game, then press **Let's Play!** and score a few turns. Try typing `knife` to see the safety check.
3. **Young Inventors Lab:** finish a solo mission and check **My Workshop**.
4. **Career Quest:** complete both scenes.
5. **Kidventure World:** do the job Hoot dreams of, then spend the coins in the town.
6. **Progress and Profile:** open a finished mission, then change the nickname or avatar.

## Credits

Sounds: [sounds/CREDITS.md](sounds/CREDITS.md). MediaPipe: [vendor/mediapipe/NOTICE](vendor/mediapipe/NOTICE) (Apache 2.0).
