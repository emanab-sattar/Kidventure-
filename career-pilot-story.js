// Career Quest: the Pilot story. Three rooms, for all three ages.
// The screens are the same as in career-doctor-story.js.
(function (root) {
  'use strict';

  var NAMES = { copilot: 'Leo', mechanic: 'Rosa', control: 'Omar', pilotAmira: 'Captain Amira', pilotBen: 'Captain Ben', pilotMei: 'Captain Mei', dadBeard: 'Erik', momScarf: 'Salma', malik: 'Malik', dad: 'Oskar', momCurly: 'Carla', luna: 'Luna', dadBald: 'Tomas', imani: 'Imani', mom: 'Nadia', grandpa: 'Walter', kai: 'Adam', hostessNia: 'Nia', hostessElif: 'Elif', hostessSuki: 'Suki', steward: 'Sami', gateAgent: 'Joana', cafe: 'Pia', marshal: 'Gus', loader: 'Bruno', fueler: 'Olga', securityMara: 'Mara', securityJon: 'Jon', securityIda: 'Ida', controlNina: 'Nina', controlTheo: 'Theo', traveler1: 'Hugo', traveler2: 'Rita', traveler3: 'Mrs. Park', traveler4: 'Lena', traveler5: 'Kofi', copilotMaya: 'Maya', copilotNoah: 'Noah', mechanicEli: 'Eli', mechanicInes: 'Ines', zuri: 'Zuri', mika: 'Mika', ravi: 'Ravi', noor: 'Noor', finn: 'Finn', diego: 'Diego', bao: 'Bao', isla: 'Isla', anya: 'Anya', tama: 'Tama', yara: 'Yara', grandma: 'Martha', nana: 'Helen' };
  // For the cards on the page where the child picks a room
  var CARDS = {
    cockpit: { '6-8': ['Rain is coming. Get the plane ready with Leo.'], '9-10': ['The air ahead is bumpy. Find out how bad it is.'], '11-12': ['There’s fog at the airport, and you can’t land. What now?'] },
    hangar: { '6-8': ['Look at the whole plane with Rosa before it flies.'], '9-10': ['Rosa says the tires are fine. Are they?'], '11-12': ['You signed that everything is checked. One thing isn’t.'] },
    gate: { '6-8': ['The flight is late. Tell everyone what is going on.'], '9-10': ['The plane is almost too heavy. One suitcase has to wait.'], '11-12': ['One passenger is missing. Do you wait or leave?'] }
  };

  // ---------------------------------------------------------------
  // THE WORDS
  // start: [who, what they say], one part at a time        after: how the story begins, for each way to do the activity
  // option: say = the button, then = 'who:face|words', next = the next question, 'again' = the same question once more, or 'end'
  //   helped + well: a choice that worked.   hurt + tricky + tip: a choice that hurt somebody, and how much.   show: what changes in the picture
  // lead: what somebody says before a question      acts: the other jobs that the child does with the hands
  // ---------------------------------------------------------------
  var STORIES = {
    cockpit: {
      '6-8': {
        start: [['teacher', 'You are the captain today, and Leo helps you fly. Tap Leo!'],
          ['copilot', 'Captain, I see dark clouds. We will be in the rain soon!'],
          ['teacher', 'Rain can shake the plane. So we get ready first. The switches are up here.']],
        job: 'Get the plane ready. Do the steps in order.',
        after: ['copilot:happy|Belts, wipers, speed. We’re ready for the rain!', 'copilot:smile|Belts, wipers, speed. Now we have all three!'],
        first: 'belt',
        close: 'teacher:happy|Good flying, Captain! Everyone is safe.',
        more: 'When there’s a lot to do, make small steps. Then do them one by one.',
        lead: { belt: 'hostessNia:worried|This is Nia. I’m with the passengers. One person is still standing!', rain: 'copilot:thinking|It’s raining hard now. You steer. What can I do?', fly: 'copilot:smile|The rain is gone. Can I turn off the belts light?' },
        acts: { fly: { type: 'steer', title: 'Fly around the clouds', job: 'Leo tells you where the big clouds are. Turn the wheel away from them.', after: 'copilot:happy|We did it! We flew around the big clouds.' } },
        q: {
          belt: { ask: 'One person is standing, and it gets bumpy soon. What do you do?', again: 'That person is still standing. What do you do now?', options: [
            { say: 'Ask the person to sit down', then: ['hostessNia:happy|They heard you! Now they sit, with a belt on.'], next: 'rain', show: 'rain', helped: 8, well: 'You saw that one person was still standing, and you asked them to sit. So nobody fell.' },
            { say: 'Ask Nia to help that person', then: ['hostessNia:happy|I helped them. Now everyone is sitting!'], next: 'rain', show: 'rain', helped: 7, well: 'You gave the job to Nia, because she was close by. So it was fast.' },
            { say: 'Fly into the rain right now', then: ['copilot:worried|Oh no! The plane shook. That person almost fell!'], next: 'again', hurt: 9, tricky: 'You flew on while one person was standing. That person almost fell.', tip: 'First check that everyone is ready. Then go.' }] },
          rain: { ask: 'Leo wants to help you. What do you say?', again: 'Leo still wants to help. What do you say now?', options: [
            { say: 'Please look for clouds for me', then: ['copilot:happy|Okay! I’ll tell you where they are.'], next: 'fly', helped: 8, well: 'You gave Leo a real job. So you could steer, and Leo looked for clouds.' },
            { say: 'Tell everyone it’s only rain', then: ['copilot:happy|I told them. Now they’re calm. And I’ll look for clouds!'], next: 'fly', helped: 8, well: 'You asked Leo to talk to everyone. So they were calm, and you could steer.' },
            { say: 'Nothing. I can do it alone', then: ['copilot:sad|But I’m a pilot too. I can help you!'], next: 'again', hurt: 5, tricky: 'You wanted to do everything alone. Leo had nothing to do, and you had too much.', tip: 'Give the other person a job too. Two people see more than one.' }] },
          fly: { ask: 'Leo wants to turn off the belts light. What do you do first?', again: 'The light is on again. What do you do first now?', options: [
            { say: 'Look for more clouds', then: ['copilot:smile|I see no more clouds. Now I turn it off.'], next: 'end', show: 'belts-off', helped: 7, well: 'You checked the sky first. Then you knew that it was safe.' },
            { say: 'Tell Leo to turn it off now', then: ['copilot:surprised|Oops! One more bump! I turned the light on again.'], next: 'again', hurt: 6, tricky: 'The belts light went off too soon. Then there was one more bump.', tip: 'Look one more time before you say that it’s over.' },
            { say: 'Wait until nothing shakes', then: ['copilot:smile|It’s calm now. So I turn it off.'], next: 'end', show: 'belts-off', helped: 7, well: 'You waited until the plane was calm. Then you knew that it was safe.' }] }
        }
      },
      '9-10': {
        start: [['teacher', 'You’re the captain today. The sky looks calm, but something is ahead of us. Tap Leo!'],
          ['copilot', 'There’s bumpy air ahead, Captain. That’s wind that shakes the plane. I don’t know how strong it is.'],
          ['teacher', 'Other pilots are already there. Call them on the radio, and call Omar at flight control too. He watches all the planes from the ground.']],
        job: 'Call all three on the radio: Captain Amira, one more pilot, and flight control.',
        after: ['teacher:smile|Now you know more. It’s very bumpy ahead, but it’s calm higher up.', 'teacher:smile|Now you know more. It’s very bumpy ahead, and Captain Mei flies around clouds like that.', 'teacher:smile|Now you know more. It’s very bumpy ahead, and you can fly higher or around it.'],
        first: 'way',
        close: 'teacher:proud|The air is calm again. Good flying, Captain!',
        more: 'When you’re not sure what is ahead, ask someone who is already there.',
        lead: { ready: 'control:thinking|It’s Omar. Three more planes are on their way to the bumpy air. What do I tell them, Captain?', photo: 'copilot:happy|Captain, look! I took a photo of a cloud that looks like a fish!' },
        acts: { ready: { type: 'level', title: 'Hold the plane steady', job: 'The wind pushes the plane. Turn the wheel until the ball is in the green part, and hold it.', after: 'copilot:happy|You held it steady, Captain! It only shakes a little now.' } },
        q: {
          way: { ask: 'We’ll be in the bumpy air in 10 minutes. What do you do?', again: 'Captain Amira is still in the bumpy air. Which way do you go?', options: [
            { say: 'Fly higher, over the bumpy air', then: ['control:smile|It’s Omar again. Yes, you can fly higher. There’s no other plane in your way.'], next: 'ready', show: 'is-high', helped: 8, well: 'You asked the others first, and then you flew over the bumpy air. That was a safe choice.' },
            { say: 'Fly around it, even if it takes longer', then: ['control:smile|It’s Omar again. Yes, you can fly around it. There’s no other plane in your way.'], next: 'ready', show: 'is-around', helped: 8, well: 'You flew around the bumpy air. It took longer, but it was safe.' },
            { say: 'Fly straight ahead, because it’s faster', then: ['copilot:worried|But Captain Amira’s whole plane is shaking! Do we want that too?'], next: 'again', hurt: 8, tricky: 'You wanted to fly straight into the bumpy air, and you already knew how much it shakes there.', tip: 'Use what other people told you. The fast way isn’t always the safe way.' }] },
          ready: { ask: 'Three planes are behind you. What do you tell Omar?', again: 'The other planes still don’t know enough. What do you tell Omar now?', options: [
            { say: 'It shakes a lot there. It’s calm higher up.', then: ['control:smile|Thank you! Then they can fly higher from the start.'], next: 'photo', helped: 9, well: 'You told Omar how bad it was, and where it was calm. So three other planes had a better flight.' },
            { say: 'It’s fine now. They can just come.', then: ['control:worried|The first one is in there now, and everything shakes! Why did nobody tell them?'], next: 'again', hurt: 7, tricky: 'You only talked about your own plane. The next pilots didn’t know what was ahead of them.', tip: 'When you know about a problem, tell the people who come after you.' },
            { say: 'Ask Captain Amira. She was in the middle of it.', then: ['control:smile|Good idea. She knows how bad it is. I’ll call her right away.'], next: 'photo', helped: 7, well: 'You sent Omar to the person who knew the most. So he could tell the other planes.' }] },
          photo: { ask: 'You’re steering, and it still shakes a little. What do you tell Leo?', again: 'You still have to steer. What do you tell Leo?', options: [
            { say: 'Show me after the bumpy part.', then: ['copilot:smile|Okay! First we fly. Then I’ll show you.'], next: 'end', show: 'level', helped: 7, well: 'You kept your eyes on the sky, and Leo could still show you the photo later.' },
            { say: 'Keep it for me, and look for clouds.', then: ['copilot:smile|Okay! I’m looking. We’re almost through it.'], next: 'end', show: 'level', helped: 8, well: 'You kept looking ahead, and you gave Leo something to do that helped you both.' },
            { say: 'Wow, show me right now!', then: ['copilot:worried|Careful, Captain! We’re leaning to the left!'], next: 'again', show: 'lean', hurt: 6, tricky: 'You looked at a photo while you had to steer. The plane started to lean.', tip: 'Finish the important thing first. The fun thing can wait a few minutes.' }] }
        }
      },
      '11-12': {
        start: [['teacher', 'You’re the captain, and we’re almost at Sunny Island. Tap the window and look out!'],
          ['copilot', 'There’s fog everywhere. I can’t see the runway, the long road where planes land. So we can’t land.'],
          ['copilot', 'We have enough fuel to wait for 30 minutes and then still fly to another airport. We can’t wait any longer than that.'],
          ['teacher', 'You decide, Captain. But first call Omar at flight control. He watches all the planes from the ground.']],
        job: 'Call Omar, and ask him at least two things.',
        after: ['teacher:thinking|Nobody knows when the fog will be gone. You can land in Green Bay, but from there it’s 2 hours by bus to Sunny Island.'],
        first: 'plan',
        close: 'teacher:proud|It wasn’t the landing we planned, but everyone is safe.',
        more: 'Before you start with a plan, think about what you’ll do if it doesn’t work.',
        lead: { waited: 'copilot:worried|We’ve waited for 25 minutes, and the fog is still here. We can only wait for 5 more minutes.', tell: 'controlTheo:thinking|This is Theo at the airport on Sunny Island. Many families are waiting here for your passengers. One family waits for the singer of their wedding tonight.', ahead: 'copilot:smile|We’ll be in Green Bay in 20 minutes. From there, it’s 2 hours by bus.' },
        acts: { land: { type: 'land', sky: 'day', title: 'Land in Green Bay', job: 'Land the plane, step by step. Captain Eva tells you what to do.', after: 'copilot:happy|We’re on the ground, and everyone is okay.' } },
        q: {
          plan: { ask: 'You can wait for 30 minutes, or fly to Green Bay. What do you do?', again: 'Landing here isn’t safe. What do you do instead?', options: [
            { say: 'Wait here, and hope that the fog goes away', then: ['control:smile|Okay, Captain. Fly in circles. I’ll call you if anything changes.'], next: 'waited', helped: 5, well: 'You gave Sunny Island a chance, and you knew how long you could wait.' },
            { say: 'Fly to Green Bay now, while there’s lots of fuel', then: ['control:smile|Okay, Captain. I’ll tell Green Bay that you’re coming.'], next: 'tell', helped: 7, well: 'You chose the safe airport early. It cost everyone time, but you never had to worry about fuel.' },
            { say: 'Land here anyway, but very slowly', then: ['copilot:worried|I can’t see the ground, Captain. That’s not safe, not even slowly.'], next: 'again', hurt: 9, tricky: 'You wanted to land without seeing the runway. Leo had to stop you.', tip: 'If one choice isn’t safe, take it away first. Then choose from what is left.' }] },
          waited: { ask: 'You can’t wait much longer. What do you do?', again: 'The fog is still here, and there’s less fuel now. What do you do?', options: [
            { say: 'Stop waiting and fly to Green Bay', then: ['copilot:smile|Okay. We have enough fuel to get there.'], next: 'tell', helped: 8, well: 'You waited, saw that it didn’t work, and changed your plan in time.' },
            { say: 'Wait for 15 more minutes', then: ['copilot:worried|Then we don’t have enough fuel for Green Bay. 30 minutes was the most.'], next: 'again', hurt: 8, tricky: 'You wanted to wait longer than your fuel allowed. Then you couldn’t have reached Green Bay.', tip: 'Decide how long you’ll wait before you start. When the time is over, change your plan.' },
            { say: 'Ask Omar how the fog looks now', then: ['control:sad|It’s even thicker now, Captain. I’m sorry.'], next: 'again' }] },
          tell: { ask: 'The families don’t know anything yet. What do you tell Theo?', again: 'The families still want to know what’s going on. What do you tell Theo?', options: [
            { say: 'We land in Green Bay. Then it’s 2 hours by bus.', then: ['controlTheo:thinking|The wedding family is sad. But now they know when she’ll be here, and they can eat first and sing later.'], next: 'ahead', helped: 8, well: 'You told the families the bad news early. They were sad, but they could still change their plans.' },
            { say: 'We land in Green Bay. I’ll tell you more on the ground.', then: ['controlTheo:thinking|Okay. But they keep asking me how late it will be, and I don’t know what to say.'], next: 'ahead', helped: 4, well: 'You told the families where you would land, before they started to guess.' },
            { say: 'Nothing yet. They’ll only get upset.', then: ['controlTheo:worried|They see that no plane has landed. Now they’re guessing, and they’re getting scared.'], next: 'again', hurt: 7, tricky: 'You wanted to keep the bad news to yourself. The families saw that no plane had landed, and got scared.', tip: 'Tell people bad news early. Then they have time to do something about it.' }] },
          ahead: { ask: 'What do you get ready before we land?', again: 'We land soon, and nothing is ready in Green Bay. What do you do?', options: [
            { say: 'Ask Omar to order the buses now', then: ['control:smile|Good idea. The buses will be there when you land.'], next: 'land', helped: 7, well: 'You asked for the buses before you landed, so nobody had to wait for them.' },
            { say: 'Find out who needs to get there first', then: ['copilot:smile|The singer and two others are in a hurry. I’ll ask Omar for buses, and they get on the first one.'], next: 'land', helped: 7, well: 'You found out who was in a hurry before you landed. So the first bus helped the right people.' },
            { say: 'Nothing. We’ll see when we get there', then: ['control:thinking|Then everyone has to wait there, Captain. The buses need 20 minutes to get to the airport.'], next: 'again', hurt: 4, tricky: 'You didn’t want to get anything ready. Then everyone would have waited even longer.', tip: 'When you know what comes next, start with it now.' }] }
 }
      }
    },
    hangar: {
      '6-8': {
        start: [['teacher', 'You are the captain today. This is Rosa. She fixes planes. Tap Rosa!'],
          ['mechanic', 'Hi, Captain! We look at every plane before it flies. Can you help me?'],
          ['teacher', 'Some things are hard to see. The flashlight helps you.']],
        job: 'Find three things that are not okay.',
        after: ['mechanic:surprised|You found all three! Now we have to fix them.'],
        first: 'door',
        close: 'teacher:happy|Good work, Captain! Now the plane can fly.',
        more: 'Look slowly, one part after the other. Then you see more.',
        lead: { lights: 'mechanic:smile|I fixed everything. Do you want to get in now?' },
        acts: { lights: { type: 'bulbs', title: 'Check the lights', job: 'Turn on the lights. Is one of them dark? Then find the right bulb.', after: 'mechanic:happy|Now all the lights work. Other planes can see us from far away!' } },
        q: {
          door: { ask: 'The small door on the plane is open. What do you do?', again: 'The small door is still open. What do you do now?', options: [
            { say: 'Ask Rosa to close it', then: ['mechanic:happy|Click! It’s closed. And I took off the red cover too.'], next: 'crack', show: 'door cover', helped: 7, well: 'You saw the small open door and asked Rosa to help. Now it can’t break when you fly.' },
            { say: 'Leave it. It’s only a small door', then: ['mechanic:worried|Oh no! The wind can break it when we fly.'], next: 'again', hurt: 7, tricky: 'You wanted to leave the small door open. The wind can break it.', tip: 'Tell someone about small things too. Small things can get big.' },
            { say: 'Show Rosa where it is', then: ['mechanic:happy|There it is! Click! And I took off the red cover too.'], next: 'crack', show: 'door cover', helped: 7, well: 'You saw the small open door and showed it to Rosa. Now it can’t break when you fly.' }] },
          crack: { ask: 'One engine has a crack. You can’t fix that. What do you do?', again: 'The engine still has a crack. What do you do now?', options: [
            { say: 'Put some tape on it', then: ['mechanic:worried|Stop! Tape is not strong enough for a plane.'], next: 'again', hurt: 8, tricky: 'You wanted to fix the engine with tape. Tape is not strong enough.', tip: 'If you don’t know how, ask someone who does.' },
            { say: 'Ask Rosa if she can fix it', then: ['mechanic:happy|Yes, I can! I put on a new part. Look!'], next: 'lights', show: 'dent +tools', helped: 8, well: 'You didn’t know how to fix the engine, so you asked Rosa. She knew how.' },
            { say: 'Don’t fly until it’s fixed', then: ['mechanic:happy|Good! Then I have time. I put on a new part. Look!'], next: 'lights', show: 'dent +tools', helped: 8, well: 'You didn’t fly with a crack in the engine. So Rosa could fix it first.' }] },
          lights: { ask: 'What do you do before you get in?', again: 'What do you do first?', options: [
            { say: 'Look at the plane one more time', then: ['mechanic:happy|Good idea! I’ll put my tools away. Now everything is okay.'], next: 'end', show: 'tools', helped: 7, well: 'You checked again before you got in. Then you were sure that it was okay.' },
            { say: 'Ask Rosa if we forgot something', then: ['mechanic:happy|Oh yes, my tools! I’ll put them away. Now you can fly!'], next: 'end', show: 'tools', helped: 7, well: 'You asked Rosa one more time. Then nothing was left under the plane.' },
            { say: 'Get in quickly and fly', then: ['mechanic:surprised|Wait! We didn’t look under the plane yet!'], next: 'again', hurt: 5, tricky: 'You wanted to fly right away. But Rosa’s tools were still under the plane.', tip: 'Stop and look one more time before you go.' }] }
        }
      },
      '9-10': {
        start: [['teacher', 'You’re the captain today, and your flight leaves in 10 minutes. Rosa takes care of the plane. Tap Rosa!'],
          ['mechanic', 'I checked the tires this morning, Captain. They’re all fine.'],
          ['teacher', 'A captain always checks too. The round tool with the needle shows if there’s enough air in the tires.']],
        job: 'Check all three pairs of tires. Is the needle green or red?',
        after: ['teacher:thinking|Two needles are green. One is red, so the tires on the right don’t have enough air.'],
        first: 'say',
        close: 'teacher:proud|The tires are good, and the plane is safe. Well done, Captain!',
        more: 'If something looks wrong to you, say it, even if someone else is sure that it’s fine.',
        lead: { say: 'mechanic:smile|All the tires are fine, right? Then I’ll put my tools away.', wait: 'mechanic:thinking|You’re right, they need air. And I have to find out why. That takes 20 minutes.', fill: 'mechanic:thinking|A small cap on the tire was loose, so the air came out. I didn’t see that this morning.' },
        acts: { fill: { type: 'fill', title: 'Fill the tires', job: 'Pump air into the tires until the needle is in the green part.', after: 'mechanic:happy|The needle is green! They have enough air now.' } },
        q: {
          say: { ask: 'One needle is red, but Rosa thinks that all the tires are fine. What do you say?', again: 'Rosa still doesn’t know about the red needle. What do you say?', options: [
            { say: 'Can you look at this needle with me?', then: ['mechanic:surprised|Oh, it’s red! This morning it was green.'], next: 'wait', helped: 8, well: 'You showed Rosa the red needle, even though she was sure. So she could see it herself.' },
            { say: 'The tires on the right need more air.', then: ['mechanic:surprised|Really? Oh, you’re right. The needle is red!'], next: 'wait', helped: 8, well: 'You told Rosa clearly which tires needed air, even though she was sure that they were fine.' },
            { say: 'Okay, you know more about tires than I do.', then: ['mechanic:smile|Great! Then you can go.', 'teacher:worried|But the needle is still red, Captain.'], next: 'again', hurt: 8, tricky: 'You saw the red needle, but you didn’t tell Rosa. The plane almost left with too little air in the tires.', tip: 'Say what you saw. The other person can only help when they know about it.' }] },
          wait: { ask: 'The passengers are waiting, and Rosa needs 20 minutes. What do you do?', again: 'Rosa still needs 20 minutes to do it well. What do you do?', options: [
            { say: 'Ask Rosa to do it in 5 minutes', then: ['mechanic:worried|Then I can only add air. I won’t find out why it came out.'], next: 'again', hurt: 6, tricky: 'You asked Rosa to hurry. Then she couldn’t find out why the tires lost air.', tip: 'Ask how long it takes to do it well, and then plan with that time.' },
            { say: 'Tell the passengers that it takes 20 minutes', then: ['mechanic:smile|Thank you. Now nobody has to hurry.'], next: 'fill', helped: 8, well: 'You told the passengers how long it takes. So Rosa had time to do it well.' },
            { say: 'Give Rosa the time, and help her', then: ['mechanic:smile|Thank you, Captain! You can use the pump.'], next: 'fill', helped: 8, well: 'You waited for Rosa, and you worked with her. So she could find out what was wrong.' }] },
          fill: { ask: 'What do you tell Rosa?', again: 'Rosa already knows that she didn’t see it. What do you tell her?', options: [
            { say: 'That’s why two people check the plane.', then: ['mechanic:smile|That’s true. One of us sees what the other one doesn’t.'], next: 'end', helped: 7, well: 'You let Rosa know that you work as a team. So she isn’t scared to tell you things.' },
            { say: 'You should have seen that this morning!', then: ['mechanic:sad|I know. I just told you that myself.'], next: 'again', hurt: 6, tricky: 'Rosa told you the truth, and you were hard on her. Next time she might not tell you.', tip: 'When someone tells you about a mistake, talk about what you can do better together.' },
            { say: 'Let’s check all the caps before I go.', then: ['mechanic:happy|Good idea! The other caps are all closed.'], next: 'end', helped: 8, well: 'You used the mistake to check the other tires too. That made the whole plane safer.' }] }
        }
      },
      '11-12': {
        start: [['teacher', 'You’re the captain, and Rosa takes care of the plane. Before every flight, you check it too and sign a list. Tap Rosa!'],
          ['mechanic', 'You already signed the list? Great! Then the passengers can get in soon.'],
          ['teacher', 'Wait, Captain. You signed your list. But you were in a hurry, and you didn’t look at the plane.']],
        job: 'Read every line on your list. Look at the plane. Is the line true?',
        after: ['teacher:worried|Two lines aren’t true. A red cover was still on, and the flaps on the right wing stop too early. I took off the cover.'],
        first: 'tell',
        close: 'teacher:proud|The plane is safe, and the list is true again.',
        more: 'Sign for something only after you’ve really looked at it.',
        lead: { tell: 'mechanic:confused|Why are you reading the list again? You already signed it.', half: 'mechanic:thinking|But your name is under this list. How is that possible?', late: 'mechanic:thinking|I need 20 minutes to fix it. The passengers will ask why they have to wait.', fix: 'mechanic:smile|You looked at the wings and signed again, so the list is true now. How will you do it before your next flight?' },
        acts: { fix: { type: 'lever', title: 'Test it again', job: 'Move the lever all the way down and up. Watch both wings, and then sign.', after: 'mechanic:smile|Both wings move the same way now, and you saw it yourself.' } },
        q: {
          tell: { ask: 'Rosa doesn’t know that you signed too early. What do you tell her?', again: 'Rosa still wants to know why you’re here. What do you tell her?', options: [
            { say: 'I signed too early. The flaps on one wing get stuck.', then: ['mechanic:thinking|I trusted that list, Captain. But I’m glad that you told me before the flight.'], next: 'late', helped: 9, well: 'You told Rosa yourself that you had signed too early. That wasn’t easy, but now she knows what is true.' },
            { say: 'The flaps on the right wing get stuck. I just saw it.', then: ['mechanic:surprised|You’re right, they do. Good that you saw it.'], next: 'half', helped: 4, well: 'You told Rosa about the wing before the flight, so the plane didn’t leave like that.' },
            { say: 'Someone must have broken it after I looked.', then: ['mechanic:confused|But nobody was here, only you and me. Are you sure?'], next: 'again', hurt: 8, tricky: 'You made up a reason. Rosa started to look for something that never happened.', tip: 'Say what you did, even if it’s only one sentence. It gets harder when you wait.' }] },
          half: { ask: 'Rosa sees that something isn’t right. What do you tell her?', again: 'Rosa is still waiting for an answer. What do you tell her?', options: [
            { say: 'I was in a hurry, so I signed without looking.', then: ['mechanic:thinking|I wish you had told me right away. But thank you for telling me now.'], next: 'late', helped: 8, well: 'You didn’t tell Rosa everything at first. But when she asked, you told her the truth.' },
            { say: 'It’s my mistake. Can we correct the list together?', then: ['mechanic:smile|Yes. Let’s cross it out and write down what is true.'], next: 'late', helped: 8, well: 'You said that it was your mistake, and you corrected the list together with Rosa.' },
            { say: 'It’s only a list. The wing is what matters.', then: ['mechanic:cross|The next pilot reads that list. If it isn’t true, nobody can trust it.'], next: 'again', hurt: 6, tricky: 'You told Rosa that the list didn’t matter. But other pilots trust what is written there.', tip: 'Think about who else trusts what you write down.' }] },
          late: { ask: 'What do you tell the passengers?', again: 'The passengers are still waiting for a reason. What do you tell them?', options: [
            { say: 'A part on the wing gets stuck, and I noticed it late. I’m sorry.', then: ['gateAgent:smile|This is Joana at the gate. A few of them weren’t happy. But one man thanked you for telling the truth.'], next: 'fix', helped: 8, well: 'You told the passengers the real reason, and you didn’t blame anyone else.' },
            { say: 'We’re making sure that the plane is safe.', then: ['gateAgent:thinking|This is Joana at the gate. They’re fine with that. But now they’re asking me what is wrong with the plane.'], next: 'fix', helped: 5, well: 'You gave the passengers a reason that was true, so they knew why they had to wait.' },
            { say: 'Rosa needs more time for the wing.', then: ['mechanic:sad|But I didn’t sign too early. Now they think that it’s my mistake.'], next: 'again', hurt: 8, tricky: 'The passengers thought that Rosa was the reason. But you had signed too early.', tip: 'Before you name someone else, ask yourself what your own part was.' }] },
          fix: { ask: 'How do you use the list next time? Tell Rosa.', again: 'The same thing could happen again. What do you tell Rosa now?', options: [
            { say: 'I look at one thing and sign, then the next.', then: ['mechanic:smile|That takes longer. But then every line is true.'], next: 'end', helped: 8, well: 'You found a way to use the list that works, even when you’re in a hurry.' },
            { say: 'You read the list to me while I check.', then: ['mechanic:happy|Sure! It takes two of us, but then we don’t miss anything.'], next: 'end', helped: 8, well: 'You asked Rosa to do the list with you. So one of you notices when something is missing.' },
            { say: 'The same way. Nothing bad happened.', then: ['mechanic:worried|Nothing happened because you looked again today. What if you don’t next time?'], next: 'again', hurt: 6, tricky: 'You didn’t want to change anything, only because it went well this time.', tip: 'When something almost goes wrong, change one thing right away.' }] }
        }
      }
    },
    gate: {
      '6-8': {
        start: [['teacher', 'You are the captain today. The flight is late, and nobody knows why. Tap Erik!'],
          ['dadBeard', 'Captain, why can’t we get on the plane?'],
          ['teacher', 'First, find out what is going on. This board helps you.']],
        job: 'Why is the flight late? Look at the window and at the board.',
        after: ['teacher:smile|Now you know why! Everyone can hear you. Tell them.'],
        first: 'why',
        close: 'teacher:happy|Good work, Captain! Everyone knew what was going on.',
        more: 'When people have to wait, tell them why, and for how long.',
        lead: { long: 'momScarf:worried|Do we have to wait for a long time?', wind: 'malik:thinking|Why can’t a plane fly in a storm?' },
        acts: { open: { type: 'board', title: 'Open the door', job: '30 minutes are over, and the storm is gone. Open the door for everyone!', after: 'teacher:smile|Everyone is on the plane.' } },
        q: {
          why: { ask: 'Everyone is listening. What do you tell them?', again: 'They still don’t know why. What do you tell them now?', options: [
            { say: 'There’s a storm, so we have to wait', then: ['dadBeard:surprised|Oh! That’s why we have to wait.'], next: 'long', helped: 8, well: 'You told everyone about the storm. Then they knew why they had to wait.' },
            { say: 'The wind is too strong to fly', then: ['dadBeard:surprised|Oh! Then I want to wait too.'], next: 'long', helped: 8, well: 'You told everyone about the strong wind. Then they knew why they had to wait.' },
            { say: 'Our flight is late today', then: ['dadBeard:confused|I know that. But why is it late?'], next: 'again', hurt: 4, tricky: 'You said that the flight was late, but not why. Erik still didn’t know what was going on.', tip: 'Say the reason too. Then people understand it.' }] },
          long: { ask: 'Salma wants to know how long it takes. What do you say?', again: 'Salma still doesn’t know how long. What do you say now?', options: [
            { say: 'It takes about 30 minutes', then: ['momScarf:smile|Okay! Then I’ll sit down and read.'], next: 'wind', show: 'sit', helped: 8, well: 'You told Salma how long it takes. Then she could sit down and read.' },
            { say: 'It won’t take very long', then: ['momScarf:confused|Is that 5 minutes, or 2 hours?'], next: 'again', hurt: 3, tricky: 'You didn’t say how long it takes. Salma still had to guess.', tip: 'Say how many minutes it takes. Then nobody has to guess.' },
            { say: 'We leave at 10:30', then: ['momScarf:smile|Thank you! Then I’ll sit down and read.'], next: 'wind', show: 'sit', helped: 8, well: 'You told Salma when you leave. Then she could sit down and read.' }] },
          wind: { ask: 'Malik has a question for you. What do you say?', again: 'Malik still wants to know. What do you say now?', options: [
            { say: 'Ask someone else, please', then: ['malik:sad|But you are the pilot. I want to ask you.'], next: 'again', hurt: 5, tricky: 'Malik asked you a good question, and you sent him away. That made him sad.', tip: 'Listen to the question first. Then give a short answer.' },
            { say: 'Strong wind can push the plane', then: ['malik:happy|Oh! So we wait until the wind is gone.'], next: 'open', helped: 7, well: 'You listened to Malik and gave him a real answer. Then he understood it.' },
            { say: 'Look how strong the wind is', then: ['malik:surprised|Wow! It blows so hard out there.'], next: 'open', helped: 7, well: 'You showed Malik the wind outside. Then he could see it himself.' }] }
        }
      },
      '9-10': {
        start: [['teacher', 'You’re the captain today. The plane is almost full, and three suitcases are left. Tap Oskar!'],
          ['dad', 'Captain, is there still space for our suitcases?'],
          ['teacher', 'The plane can take only 30 more kilos. With more, it’s too heavy to fly. So we weigh the suitcases first.']],
        job: 'Weigh the suitcases. Then choose which one flies tomorrow.',
        after: ['teacher:smile|Now the plane isn’t too heavy. But Oskar doesn’t know yet that his suitcase has to wait.', 'teacher:smile|Now the plane isn’t too heavy. But Carla doesn’t know yet that her suitcase has to wait.'],
        first: 'oskar', begin: { dad: ['oskar'], momCurly: ['carla'] },
        close: 'teacher:proud|The plane isn’t too heavy, and everyone knows what happens next.',
        more: 'When you have to say no, say why, and say what you can do.',
        lead: { oskar: 'dad:worried|Captain, is something wrong with my suitcase?', carla: 'momCurly:worried|Captain, is something wrong with my suitcase?', fair: 'luna:thinking|My suitcase can fly today, but one of the others can’t. Is that fair?' },
        acts: { open: { type: 'board', title: 'Open the door', job: 'The plane is ready. Open the door for everyone!', after: 'teacher:smile|Everyone is on the plane.' } },
        q: {
          oskar: { ask: 'Oskar’s suitcase flies tomorrow. What do you tell him?', again: 'Oskar still doesn’t understand it. What do you tell him now?', options: [
            { say: 'The plane is too heavy. Your suitcase is the heaviest.', then: ['dad:thinking|I see. But my tools are in there. I need them tomorrow at noon.'], next: 'oskar2', helped: 8, well: 'You told Oskar the real reason why you chose his suitcase. He didn’t like it, but he understood it.' },
            { say: 'Your suitcase has to stay here today.', then: ['dad:worried|Here? But why? And when do I get it back?'], next: 'again', hurt: 5, tricky: 'You told Oskar that his suitcase had to stay, but not why. He got worried about it.', tip: 'When you say no, tell the reason, and tell what happens next.' },
            { say: 'If yours waits, only one suitcase has to wait.', then: ['dad:thinking|Okay, one is better than two. But my tools are in there. I need them tomorrow at noon.'], next: 'oskar2', helped: 8, well: 'You explained to Oskar that only one suitcase had to wait this way. That sounded fair to him.' }] },
          oskar2: { ask: 'Oskar needs his tools tomorrow at noon. What do you do?', again: 'Oskar still needs his tools at noon. What can you really do?', options: [
            { say: 'Put his suitcase on the first flight tomorrow', then: ['dad:smile|At 8 in the morning? Then I have it in time. Thank you!'], next: 'fair', helped: 9, well: 'You asked yourself what Oskar needed, and you found a way that worked for him.' },
            { say: 'Give him a number to call about his suitcase', then: ['dad:thinking|Okay, then I can ask when it gets there tomorrow. I hope that’s before noon.'], next: 'fair', helped: 5, well: 'You gave Oskar something that he could do himself.' },
            { say: 'Tell him that it comes today after all', then: ['dad:happy|Really? That’s great!', 'teacher:worried|But there’s no other flight today, Captain. He’ll wait for nothing.'], next: 'again', hurt: 7, tricky: 'You told Oskar something nice, but it wasn’t true. He would have waited for nothing.', tip: 'Only say what you can really do, even if it sounds less nice.' }] },
          carla: { ask: 'Carla’s suitcase flies tomorrow. What do you tell her?', again: 'Carla still doesn’t understand it. What do you tell her now?', options: [
            { say: 'The plane is too heavy, and your play is on Friday.', then: ['momCurly:thinking|That’s true, I have three more days. But I have to be sure that it comes.'], next: 'carla2', helped: 8, well: 'You remembered that Carla needs her costumes on Friday. So you chose someone who could wait.' },
            { say: 'Your suitcase has to stay here today.', then: ['momCurly:worried|Here? But why? And when do I get it back?'], next: 'again', hurt: 5, tricky: 'You told Carla that her suitcase had to stay, but not why. She got worried about it.', tip: 'When you say no, tell the reason, and tell what happens next.' },
            { say: 'One has to wait, and Oskar needs his before you do.', then: ['momCurly:thinking|Okay, I can wait a day. But I have to be sure that it comes.'], next: 'carla2', helped: 8, well: 'You looked at who needed their suitcase first, and you explained it to Carla.' }] },
          carla2: { ask: 'Carla wants to be sure that her costumes come in time. What do you do?', again: 'Carla is still worried about the costumes. What do you do now?', options: [
            { say: 'Put her suitcase on the first flight tomorrow', then: ['momCurly:smile|Then it comes two days before the play. Thank you!'], next: 'fair', helped: 9, well: 'You asked yourself what Carla needed, and you found a way that worked for her.' },
            { say: 'Tell her not to worry about it', then: ['momCurly:worried|But I do worry! 20 children need those costumes.'], next: 'again', hurt: 5, tricky: 'You told Carla not to worry, but nothing changed for her. So she still worried.', tip: 'Do something about the problem. That helps more than saying that it’s fine.' },
            { say: 'Give her a number to call about her suitcase', then: ['momCurly:smile|Good. Then I can call them and ask where it is.'], next: 'fair', helped: 6, well: 'You gave Carla something that she could do herself.' }] },
          fair: { ask: 'Luna wants to know if it’s fair. What do you tell her?', again: 'Luna still wants to know. What do you tell her now?', options: [
            { say: 'Yours is light. If it stays, we’re still too heavy.', then: ['luna:smile|Oh! So it wouldn’t help if mine stays here.'], next: 'open', helped: 8, well: 'You showed Luna why you didn’t choose her suitcase. Then she could see that it was fair.' },
            { say: 'Someone has to wait, so I asked who needs what.', then: ['luna:smile|Okay. That sounds fair to me.'], next: 'open', helped: 8, well: 'You told Luna how you made your choice. Then she could see that it was fair.' },
            { say: 'Be glad that it isn’t your suitcase.', then: ['luna:sad|I am glad. But I still want to know why.'], next: 'again', hurt: 5, tricky: 'Luna asked you a real question, and you didn’t answer it. She felt bad for asking.', tip: 'When someone asks if it’s fair, tell them how you chose.' }] }
        }
      },
      '11-12': {
        start: [['teacher', 'You’re the captain. It’s 10:20, and your flight leaves at 10:30. Tap Nadia!'],
          ['mom', 'Can we go soon? I have to catch another flight on Sunny Island.'],
          ['teacher', 'We can’t go yet. An older man called Walter is missing. His suitcase is on the plane. If he doesn’t come, we have to take it out before we fly.']],
        job: 'Ask everyone about Walter. Where could he be?',
        after: ['teacher:thinking|Every flight leaves from its own gate, and this is Gate 4. Now you can look for Walter.'],
        first: 'where',
        close: 'teacher:smile|That was a hard choice, Captain. You made it, and you talked with the person it was hardest for.',
        more: 'When every choice costs something, tell people what you chose, and why.',
        lead: { wait: 'teacher:thinking|It’s 10:25. Walter needs 15 minutes, so he’s here at 10:40.', nadia: 'mom:cross|So I miss my next flight because of a man that I don’t even know?', walter: 'grandpa:sad|You’re leaving without me? My daughter is waiting for me on Sunny Island.', five: 'grandpa:sad|I’m walking as fast as I can, Captain! And now you’re leaving without me?' },
        acts: { open: { type: 'board', title: 'Open the door', job: 'It’s time to go. Open the door for everyone!', after: 'teacher:smile|The door is closed, and the plane is ready.' } },
        q: {
          where: { ask: 'Think about what everyone told you. Where do you look for Walter?', again: 'Walter isn’t there. Where do you look now?', options: [
            { say: 'At Gate 14', sure: ['You want to look for Walter at Gate 14.', 'Yes, go to Gate 14'], go: ['far', 'grandpa:surprised|Oh no, this is Gate 14? I’m at the wrong gate! And I walk so slowly.', 'teacher:thinking|You found him! It’s a long way back. Let’s call security, so someone can walk with him.', 'Call security'],
              call: { who: 'securityMara', name: 'Mara', at: 'Security', talk: [
                ['smile', 'Hello, Captain! This is Mara from security. What happened?', [['A passenger is at the wrong gate.', 1], ['I need your help at Gate 14.', 1]]],
                ['thinking', 'I’m close to Gate 14. Who am I looking for?', [['Walter. He walks with a cane.', 3], ['An older man. That’s all I know.', 2]]],
                ['confused', 'I see a few older men here. Do you know more about him?', [['His name is Walter, and he has a cane.', 3]]],
                ['happy', 'I see him! What should I do now?', [['Please walk to Gate 4 with him.', 4], ['Tell him to run to Gate 4.', 5]]],
                ['smile', 'Sure! We’ll walk slowly. That takes 15 minutes.', [['Thank you, Mara!', -1]]],
                ['worried', 'He can’t run, Captain. I’ll walk with him. That takes 15 minutes.', [['That’s better. Thank you, Mara!', -1]]]] },
              then: ['grandpa:smile|Thank you for sending Mara, Captain! We’re walking together now.'], next: 'wait', show: 'help', helped: 8, well: 'You listened to everyone and understood that Walter had mixed up Gate 4 and Gate 14.' },
            { say: 'At the café', sure: ['You want to look for Walter at the café. Pia works there, so you can call her and ask.', 'Yes, look at the café'],
              call: { who: 'cafe', name: 'Pia', at: 'The café', talk: [
                ['smile', 'Hello, this is Pia from the café!', [['Is Walter there with you?', 1], ['Do you know where Walter went?', 2]]],
                ['thinking', 'A man with a cane? He was here, but he left 10 minutes ago.', [['Do you know where he went?', 2], ['Okay. Thank you, Pia!', -1]]],
                ['thinking', 'He bought water, and then he looked for his gate. I didn’t see where he went.', [['Okay. Thank you, Pia!', -1]]]] },
              then: ['teacher:thinking|So Walter isn’t at the café anymore. Who talked to him after that?'], next: 'again', hurt: 2, tricky: 'You called the café, but Tomas had told you that Walter wasn’t there anymore.', tip: 'Think about who saw him last, and start there.' },
            { say: 'On the plane', sure: ['You want to look for Walter on the plane. Nia works there, so you can call her and ask.', 'Yes, look on the plane'],
              call: { who: 'hostessNia', name: 'Nia', at: 'On the plane', talk: [
                ['smile', 'Hello, Captain! This is Nia. I’m on the plane, getting it ready.', [['Is Walter in his seat?', 1], ['Can you look for Walter, please?', 2]]],
                ['thinking', 'No, Captain. His seat is empty.', [['Can you look at the other seats too?', 2], ['Okay. Thank you, Nia!', -1]]],
                ['thinking', 'I looked everywhere. Nobody is on the plane yet.', [['Thank you for looking, Nia!', -1]]]] },
              then: ['teacher:thinking|So Walter isn’t on the plane. Who saw him last?'], next: 'again', hurt: 2, tricky: 'You called the plane, but nobody had seen Walter there.', tip: 'Think about who saw him last, and start there.' }] },
          wait: { ask: 'After 10:35, Nadia misses her next flight. What do you do?', options: [
            { say: 'Wait for Walter until 10:40', then: ['grandpa:happy|Thank you, Captain! We’re on our way.'], next: 'nadia', show: 'wait', helped: 6, well: 'You waited, so Walter wasn’t left behind. And you didn’t hide that it was hard for Nadia.' },
            { say: 'Take his suitcase out and leave at 10:30', then: ['mom:smile|Then I can still catch my next flight. Thank you!'], next: 'walter', show: 'leave', helped: 6, well: 'You left on time, so Nadia could catch her next flight. And you told Walter yourself.' },
            { say: 'Wait until 10:35, then leave without him', then: ['mom:thinking|Okay, until 10:35. Then I can still catch my next flight.'], next: 'five', show: 'leave5', helped: 5, well: 'You gave Walter 5 more minutes, and you still thought of Nadia. It wasn’t enough for him, but you tried.' }] },
          nadia: { ask: 'Nadia is upset. What do you tell her?', again: 'Nadia still has a problem because of your choice. What do you tell her?', options: [
            { say: 'Yes, and I’m sorry. I’ll ask for a later flight for you.', then: ['mom:thinking|I’m still not happy about it. But thank you for helping me.'], next: 'open', helped: 9, well: 'You waited for Walter, and you also helped Nadia with the problem that it caused.' },
            { say: 'I didn’t want to leave Walter behind.', then: ['mom:thinking|I understand that. I still need a new flight, though.'], next: 'open', helped: 6, well: 'You told Nadia honestly why you waited. She understood it, even though it was bad for her.' },
            { say: 'It’s only one flight. That’s not so bad.', then: ['mom:cross|For you, maybe. Now I don’t know how I’ll get there today.'], next: 'again', hurt: 7, tricky: 'You told Nadia that her problem was small. For her, it wasn’t.', tip: 'When your choice is bad for someone, say that you see it, and ask what they need.' }] },
          walter: { ask: 'Walter can hear you on Mara’s phone. What do you tell him?', again: 'Walter still doesn’t know what to do. What do you tell him now?', options: [
            { say: 'I’m sorry. Mara will bring you your suitcase.', then: ['grandpa:thinking|Okay. Then I’ll stay with Mara, and I’ll call my daughter.'], next: 'open', helped: 8, well: 'You left without Walter, but you made sure that Mara helps him.' },
            { say: 'You went to the wrong gate. That’s your mistake.', then: ['grandpa:sad|I know that. But now I don’t know what to do.'], next: 'again', hurt: 7, tricky: 'Walter already knew that he was at the wrong gate. He needed help, and you only blamed him.', tip: 'When someone made a mistake, tell them what they can do now.' },
            { say: 'Someone here would miss her next flight. You can fly tomorrow.', then: ['grandpa:thinking|I’m sad about it, but I understand. Then I’ll tell my daughter.'], next: 'open', helped: 7, well: 'You told Walter the real reason, and when he could fly.' }] }
        }
      }
    }
  };
  // Leaving after 5 more minutes asks the same as leaving on time
  STORIES.gate['11-12'].q.five = STORIES.gate['11-12'].q.walter;

  // What the picture shows while the words are said. One beat for each part of the start.
  var STAGE = {
    cockpit: {
      '6-8': { act: 'steps', task: { steps: ['belts', 'wipers', 'slow'] }, keys: ['order', 'mixed'], people: ['copilot'], beats: [{ light: 'copilot', people: { copilot: 'worried' } }, { light: 'copilot', mood: 'worried' }, { light: 'switches', mood: 'smile' }] },
      '9-10': { act: 'radio', task: { first: 'amira', calls: 3 }, keys: ['ben', 'mei', 'control'], people: ['copilot'], beats: [{ light: 'copilot', people: { copilot: 'thinking' } }, { light: 'copilot', mood: 'worried' }, { light: 'radio', mood: 'smile' }] },
      '11-12': { act: 'radio', task: { only: 'control', calls: 1, asks: 2 }, keys: ['control'], people: ['copilot'], beats: [{ light: 'window', people: { copilot: 'thinking' } }, { light: 'copilot', mood: 'worried' }, { light: 'copilot', mood: 'thinking' }, { light: 'radio', mood: 'smile' }] }
    },
    hangar: {
      '6-8': { act: 'look', keys: ['all'], people: ['mechanic'], beats: [{ light: 'mechanic', people: { mechanic: 'smile' } }, { light: 'mechanic', mood: 'happy' }, { light: 'torch', mood: 'smile' }] },
      '9-10': { act: 'tires', task: { leave: true }, keys: ['all'], people: ['mechanic'], beats: [{ light: 'mechanic', people: { mechanic: 'smile' } }, { light: 'mechanic', mood: 'smile' }, { light: 'torch', mood: 'smile' }] },
      '11-12': { act: 'list', keys: ['all'], people: ['mechanic'], beats: [{ light: 'mechanic', people: { mechanic: 'smile' } }, { light: 'mechanic', mood: 'happy' }, { light: 'mechanic', mood: 'worried' }] }
    },
    gate: {
      '6-8': { act: 'clues', keys: ['all'], people: ['dadBeard', 'momScarf', 'malik'], beats: [{ light: 'dadBeard', people: { dadBeard: 'confused', momScarf: 'worried', malik: 'thinking' } }, { light: 'dadBeard', mood: 'confused' }, { light: 'board', mood: 'smile' }] },
      '9-10': { act: 'weigh', keys: ['dad', 'momCurly'], people: ['dad', 'momCurly', 'luna'], beats: [{ light: 'dad', people: { dad: 'thinking', momCurly: 'smile', luna: 'smile' } }, { light: 'dad', mood: 'thinking' }, { light: 'scale', mood: 'smile' }] },
      '11-12': { act: 'ask', keys: ['all'], people: ['dadBald', 'imani', 'mom'], beats: [{ light: 'mom', people: { dadBald: 'smile', imani: 'thinking', mom: 'worried' } }, { light: 'mom', mood: 'worried' }, { light: 'desk', mood: 'thinking' }] }
    }
  };
  Object.keys(STAGE).forEach(function (id) { Object.keys(STAGE[id]).forEach(function (a) { STAGE[id][a].dress = {}; }); });

  // ---------------------------------------------------------------
  // THE SKILLS. Every room and age has one main skill and two mini skills. [name, how a captain shows it]
  // ---------------------------------------------------------------
  var MAIN = {
    cockpit: ['Making safe decisions', 'finds out what is ahead, takes away what is not safe, and then decides'],
    hangar: ['Checking carefully', 'looks at everything, also when somebody is sure that it is fine'],
    gate: ['Explaining clearly', 'says what is going on, why, and what happens next, in words that everybody understands']
  };
  var MINI = {
    steps: ['Following steps', 'does one thing after the other, in the right order'],
    team: ['Working as a team', 'gives the others a real job and uses what they see'],
    focus: ['Staying focused', 'finishes what matters now, and keeps the rest for later'],
    calmOthers: ['Keeping people calm', 'tells people honestly what is going on and how long it takes'],
    change: ['Changing the plan', 'lets go of a plan in time when it does not work'],
    ahead: ['Thinking ahead', 'gets things ready before they are needed'],
    closely: ['Looking closely', 'notices small things that others do not see'],
    help: ['Asking for help', 'asks somebody who knows how, and does not guess'],
    speakUp: ['Speaking up', 'says what looks wrong, also when somebody else is sure'],
    patient: ['Staying patient', 'gives good work the time that it needs'],
    honest: ['Being honest', 'says what really happened, also when it was their own mistake'],
    again: ['Checking again', 'looks a second time and changes what almost went wrong'],
    listen: ['Listening', 'hears what somebody really wants to know'],
    calm: ['Staying calm', 'answers quietly, also when many people want something'],
    fair: ['Being fair', 'compares what everybody needs before deciding'],
    kindNo: ['Saying no kindly', 'says no with the real reason, and says what is still possible'],
    compare: ['Comparing choices', 'sees what every choice costs, and for whom'],
    own: ['Taking responsibility', 'stands by a choice and talks to the people whom it hurts']
  };
  var SETS = {
    cockpit: { '6-8': ['steps', 'team'], '9-10': ['focus', 'calmOthers'], '11-12': ['change', 'ahead'] },
    hangar: { '6-8': ['closely', 'help'], '9-10': ['speakUp', 'patient'], '11-12': ['honest', 'again'] },
    gate: { '6-8': ['listen', 'calm'], '9-10': ['fair', 'kindNo'], '11-12': ['compare', 'own'] }
  };

  // What is true in each story. Gemini gets this when a child types an own idea, so that the story still fits together.
  // did: what the child found out or chose in the first activity, for each way to do it. cast: who can speak, when somebody is not in the room
  var TRUE = {
    cockpit: {
      '6-8': { facts: 'The plane is in the air. Dark clouds and rain are ahead, and it gets bumpy, but it is not dangerous when everybody sits with a belt on. Leo is the second pilot and wants to help. One passenger is still standing after the belts light went on. Nia, the flight attendant, is with the passengers and talks with the captain on the plane’s phone. Leo can look at the screen and say where the clouds are. The captain steers around the big clouds, and then the rain is over.', did: 'The captain turned on the belts light and the wipers, and now the plane flies slower.', cast: ['copilot', 'hostessNia'] },
      '9-10': { facts: 'The plane is in the air at 10,000 meters. In 10 minutes it reaches an area with bumpy air. It is 50 kilometers long. Everything in it shakes, but nobody is hurt. The air above it, at 11,000 meters, is calm. Flying around it takes 10 more minutes. The captain has to ask Omar at flight control before the plane changes its way. It can still shake a little for about 5 minutes. Three more planes are on their way to the same place, and Omar can tell their pilots what the captain knows.', did: 'The captain called Captain Amira, who is flying in the bumpy air, one more pilot, and Omar at flight control. Now the captain knows how bad it is and which ways are calm.', cast: ['copilot', 'control'] },
      '11-12': { facts: 'The plane is close to Sunny Island, where it should land. There is thick fog, nobody can see the runway, and landing there now is not safe. Nobody knows when the fog will be gone. The fuel is enough to wait for 30 minutes and still fly to the airport in Green Bay. There is no fog in Green Bay. From there it takes 2 hours by bus to Sunny Island. The passengers know about the fog. One of them has to sing at a wedding on Sunny Island tonight. Families are waiting for the passengers at the airport on Sunny Island, and they do not know about it yet. Omar at flight control can order buses. They need 20 minutes to get to the airport in Green Bay, and the plane needs 20 minutes too. The passengers cannot make phone calls during the flight. Theo works at the airport on Sunny Island. He is with the families and can talk with the captain on the radio.', did: 'The captain called Omar and asked what he knows about the fog and about other places to land.', cast: ['copilot', 'control', 'controlTheo'] }
    },
    hangar: {
      '6-8': { facts: 'The plane stands in the hangar and flies soon. Rosa is the mechanic. She can fix planes, and the captain cannot. Three things are not okay: a small door on the plane is open, a red cover is still on a little pipe, and the edge of one engine has a crack. Rosa can close the door, take off the cover and put a new part on the engine. One light on a wing is dark and needs a new bulb. The plane does not fly until all of it is okay.', did: 'The captain looked at the whole plane with a flashlight and found the open door, the red cover and the crack.' },
      '9-10': { facts: 'The plane should leave in 10 minutes, so with Rosa’s work it leaves late. Rosa is the mechanic. She checked the tires this morning and is sure that they are fine. That was true in the morning. Since then, air came out of the tires on the right because a small cap was loose. Rosa needs 20 minutes to do it well: fill the tires and find out why they lost air. With too little air, the plane may not leave. The passengers are waiting.', did: 'The captain checked all three sets of tires. Two needles were green. The needle of the tires on the right was red.' },
      '11-12': { facts: 'Before every flight, the captain checks the plane and signs a list. Today the captain was in a hurry and signed the whole list without looking at the plane. Two lines were not true. A red cover was still on, and Captain Eva has taken it off now. Flaps are parts of the wings that move up and down, and pilots need them to start and land. The flaps on the right wing stop too early, because a screw is loose. Rosa, the mechanic, trusts the list and does not know this. She needs 20 minutes to fix it. The passengers will ask why they have to wait. The list can be corrected, and other pilots trust what is written there. Nobody else did anything wrong. Joana works at the gate. She is with the passengers, who are still waiting to get in, and can tell the captain what they say.', did: 'The captain read the signed list again, line by line, and looked at the plane. Three lines were true. Two were not: a red cover was still on, and the flaps on the right wing stopped too early.', cast: ['mechanic', 'gateAgent'] }
    },
    gate: {
      '6-8': { facts: 'The flight to Sunny Island is late because of a storm at the airport. The wind is too strong, and strong wind can push a plane. It is 10:00 now, and the plane leaves at 10:30, in about 30 minutes, when the storm is gone. The passengers did not know why they have to wait. Everybody has a seat on the plane.', did: 'The captain looked out of the window and saw the storm, and read 10:30 on the flight board.' },
      '9-10': { facts: 'The plane is almost full and can take only 30 more kilos. Oskar’s suitcase is 21 kilos, with tools that he needs tomorrow at noon. Carla’s suitcase is 14 kilos, with costumes for a school play on Friday, in 3 days. Luna’s suitcase is 9 kilos, with swimming things. Together that is 44 kilos, so one suitcase has to fly tomorrow. Without Luna’s it is still too heavy. The first flight tomorrow is at 8 in the morning. There is no other flight today. All three people can fly today.', did: { dad: 'The captain weighed the suitcases and chose that Oskar’s suitcase flies tomorrow. Oskar does not know it yet.', momCurly: 'The captain weighed the suitcases and chose that Carla’s suitcase flies tomorrow. Carla does not know it yet.' } },
      '11-12': { facts: 'This is Gate 4. The flight leaves at 10:30. Walter, an older man who walks slowly with a cane, is missing. He mixed up Gate 4 and Gate 14, so he is at Gate 14 now, and he needs 15 minutes to walk back. His daughter is waiting for him on Sunny Island. His suitcase is on the plane. When a passenger does not come, the suitcase has to come out before the plane leaves. If the plane leaves after 10:35, Nadia misses her next flight. Walter can fly tomorrow. No choice is good for everybody.', did: 'The captain asked everyone about Walter. Tomas saw him leave the café, and Imani showed him the way to Gate 14.', cast: ['dadBald', 'imani', 'mom', 'grandpa'] }
    }
  };
  function skillSet(place, age) { return { main: MAIN[place], mini: SETS[place][age].map(function (k) { return MINI[k]; }) }; }

  var HE = ['copilot', 'copilotNoah', 'mechanicEli', 'control', 'controlTheo', 'pilotBen', 'steward', 'marshal', 'loader', 'securityJon', 'traveler1', 'traveler5', 'dadBeard', 'dad', 'dadBald', 'grandpa', 'kai', 'ravi', 'malik', 'finn', 'diego', 'bao', 'tama'], ROOM = { cockpit: 'the cockpit of a plane', hangar: 'the hangar, a big hall where planes are checked', gate: 'the airport gate, where passengers wait for their flight' };

  function card(id, age) { return CARDS[id][age] || CARDS[id]['6-8']; }
  function part(id, age) { return STORIES[id] ? { words: STORIES[id][age], stage: STAGE[id][age] } : null; }

  // 'who:face|words' for one or two people. Two lines by the same person go in one bubble.
  function spoken(lines) {
    var out = [];
    lines.forEach(function (l) { var cut = l.indexOf('|'), who = l.slice(0, cut).split(':'), last = out[out.length - 1]; if (last && last.who === who[0]) { last.words.push(l.slice(cut + 1)); last.mood = who[1]; } else out.push({ who: who[0], mood: who[1], words: [l.slice(cut + 1)] }); });
    return out;
  }
  // The ending talks about the choice that hurt somebody most, and about the choice that put it right.
  // Without such a choice it talks about the one that helped most.
  function lookBack(past, more) {
    var bad = -1, well = null;
    past.forEach(function (c, i) { if (c.tricky && (bad < 0 || c.hurt > past[bad].hurt)) bad = i; });
    past.slice(bad + 1).forEach(function (c) { if (c.well && (!well || (bad < 0 && c.helped >= well.helped))) well = c; });
    return { well: well ? well.well : 'You found out what was going on before you decided. That’s what a good captain does.', tricky: bad < 0 ? '' : past[bad].tricky, tip: bad < 0 ? more : past[bad].tip };
  }

  function mix(list) { for (var i = list.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = list[i]; list[i] = list[j]; list[j] = x; } return list; }
  var THINGS = { cockpit: 'a steering wheel, three switches for the lights, the wipers and the belts light, a lever for the speed, a lever for the wheels, a radar and a radio', hangar: 'the plane, a flashlight, a tool that measures the air in the tires, and a red tool cart', gate: 'a big window with a view of the plane, a flight board, a desk with a microphone, blue seats, a scale for suitcases and a door' };
  var HEADER = 'You write a short, warm story for a children\'s website. The child who plays is the captain of a passenger plane today. Captain Eva, a kind owl, is the helper and talks to the child. Write in American English, with the words and the spelling that children in the United States use.\nTHE CHILD WHO PLAYS IS ALWAYS THE CAPTAIN, NEVER A PASSENGER. Never ask the child to solve school work, and never test what they know about planes. Every question is about what the captain does for the flight and the people in it.\n\n';
  var CAPTAIN = 'WHAT THE STORY IS ABOUT: the work of a real captain. Checking the plane, working with the crew, finding out what is ahead, deciding what is safe, changing the plan in time, and telling people what is going on. Being kind is how the captain does the job, never the job itself. The captain does not do the work of others: no checking of tickets or boarding passes, no opening of suitcases, no serving of food, no repairs, no lifting or carrying. The captain finds out, decides and explains, and asks the person whose job it is to do the rest. No quarrels at home, no secrets, no problems with friends that need solving.\n' +
    'IT MUST BE SAFE: every flight ends well. No crash, no fire, no falling, no broken engine in the air, nobody is hurt, ill or in real danger, no child is lost, and no bad people. Nothing scary. The captain never does something that a real captain is not allowed to do. Never promise something that a captain cannot know. No religion, politics, brands, film or game characters.\n';
  // The child who plays is the captain. A story that turns them into a passenger is thrown away.
  var PASSENGER = /\byou(’re|'re| are) (a passenger|the passenger|ill|sick|hurt)\b|\byour (own )?(mom|mum|dad|parents?|teacher|seat number)\b/i;
  // What this job is about. Everything else, the safety check too, comes from career-story-base.js, which every job uses.
  var BASE = root.CareerStoryBase.create({
    // One finished story, so Gemini sees how the parts fit together. It never takes over what happens in it
    example: { start: {"title":"The Man on the Wing","facts":"The plane is safe and ready. Eli changed a small lamp on the wing, and the passengers saw him there with a wrench. They want to fly, but they don’t dare to get on.","truth":"The passengers saw Eli on the wing with a wrench and think that the wing is broken.","issue":"The plane is ready, but the passengers don’t want to get on.","part":"The checklist shows that everything on the plane is fine.","left":"The passengers still stay in their seats at the gate, although the plane is safe and has to leave soon.","first":"The plane is ready, Captain. But nobody is getting on.","other":"I called the passengers, but they stay in their seats.","after":"So the plane is safe. But they still don’t want to get on.","goals":["Find out why the passengers stay at the gate.","Tell them the truth about the wing.","Everybody sits in the plane, and it can leave."]},
      rest: {"plan":"The captain finds out that the passengers saw Eli on the wing. So they are not in the mood to hurry, they are afraid. The captain tells them what Eli really did, because then they can decide with good reason. They get on, and the plane leaves when everybody sits.","q1ask":"The plane is fine, but the passengers stay at the gate. How do you find out why?","q1good1":{"say":"Ask Nia what they talk about","who":"Nia","mood":"thinking","line":"They saw Eli on the wing with a wrench. They think that it’s broken.","you":"You asked Nia, because she was with the passengers. So you found out what they were afraid of."},"q1good2":{"say":"Go over and ask them","who":"Nia","mood":"surprised","line":"Good that you came! They saw Eli working on the wing, and now they think that it’s broken.","you":"You went to the passengers and listened to them. That showed you the real reason."},"q1wrong":{"say":"Call them one more time","who":"Nia","mood":"worried","line":"They heard you. But they just look at the wing and stay where they are.","you":"You called the passengers again. Nobody came, because you didn’t know the reason yet.","tip":"When people don’t do what you ask, find out why."},"q1fixAsk":"Nobody gets up, and they all look at the wing. What do you do?","q1fix1":{"say":"Ask what they saw there","who":"Nia","mood":"thinking","line":"Eli with a wrench. So they think that the wing is broken.","you":"You asked what the passengers saw. Then it was clear why they stayed."},"q1fix2":{"say":"Ask Eli what he did there","who":"Eli","mood":"surprised","line":"I only changed a small lamp. Do they think that the wing is broken?","you":"You asked Eli, and that explained why the passengers were afraid."},"q2ask":"The passengers think that the wing is broken. What do you do about it?","q2good1":{"say":"Tell them what Eli really did","who":"Nia","mood":"smile","line":"You told them about the new lamp, and they nodded. The first ones are getting up!","you":"You told the passengers what really happened. So they weren’t afraid anymore."},"q2good2":{"say":"Ask Eli to show them the lamp","who":"Eli","mood":"happy","line":"I showed them the old lamp, and they laughed. Now they’re getting up!","you":"You let Eli show the lamp. The passengers could see that it was something small."},"q2wrong":{"say":"Say that everything is fine","who":"Nia","mood":"thinking","line":"They heard that. But they still ask me what Eli did up there.","you":"You said that all was fine, but not what had happened. So the passengers still wondered.","tip":"Don’t only say that it’s okay. Tell people what happened."},"q2fixAsk":"They still want to know what happened on the wing. What do you do?","q2fix1":{"say":"Explain the new lamp","who":"Nia","mood":"smile","line":"A new lamp, that’s all! Now they understand, and they’re getting up.","you":"You explained the lamp, and then the passengers trusted you."},"q2fix2":{"say":"Let them ask you questions","who":"Nia","mood":"happy","line":"They asked about the wing, and you told them about the lamp. Now they’re getting up!","you":"You took time for the questions of the passengers. That made them calm."},"q3ask":"The passengers are getting on now. What do you do before the plane leaves?","q3good1":{"say":"Go through the checklist again","who":"Eli","mood":"proud","line":"Everything is okay, and the new lamp works too. Have a good flight!","you":"You checked everything again, although you were in a hurry. That keeps everybody safe."},"q3good2":{"say":"Ask Nia if everybody is sitting","who":"Nia","mood":"happy","line":"Yes, and all the belts are closed. We can go!","you":"You asked Nia before you left. So you knew that everybody was safe."},"q3wrong":{"say":"Start rolling to save time","who":"Nia","mood":"worried","line":"Wait, please! Two people are still standing.","you":"You wanted to save time. But two passengers were still standing, and they nearly fell.","tip":"First make sure that everybody is ready. Then go."},"q3fixAsk":"You stopped, and two passengers are still standing. What do you do?","q3fix1":{"say":"Wait until they sit","who":"Nia","mood":"smile","line":"Thank you. Now everybody is sitting, and we can go.","you":"You waited for the last two passengers. Then all of them were safe."},"q3fix2":{"say":"Ask Nia to help them","who":"Nia","mood":"smile","line":"I showed them their seats. Their belts are closed, so we can go!","you":"You asked Nia for help, and soon everybody was sitting."},"more":"When people are worried, tell them what really happened."} },
    stake: 'It is about this flight: if it is safe, when it can go, or what the people have to know about it. ',
    who: 'captain', owl: 'Captain Eva', names: NAMES, people: 'crew|passengers?|pilot|captain',
    our: 'our flight', here: 'on our flight', doNext: 'What will you do as the captain?', last: 'for this flight', one: 'a person', One: 'The person', them: 'these people',
    act: 'ACTION. The reason is known, and the captain acts on it. The others begin to do their part.',
    danger: ' One exception: when it would bring the flight or a person into danger, it does not happen. Somebody in the story stops the captain in time and says why, and "answer" is "mistake".',
    story: 'the story is about people, the flight and what is safe.', life: 'the child\'s own life', after: ' When the main problem is solved, it is the one last useful thing for this flight.',
    alone: function (age) { return (age === '6-8' ? '' : ' From the words alone nobody can tell which one is best.') + ' They are about the same length.'; },
    room: ROOM, things: THINGS, about: about, stranger: stranger, notPlayer: PASSENGER,
    start: function (g) { return HEADER + skillText(g.place, g.age) + CAPTAIN; }
  });
  var MOST_LETTERS = 160, MOST_TURNS = BASE.MOST_TURNS, LANGUAGE = BASE.LANGUAGE, CLEAR = BASE.CLEAR, FACES = BASE.FACES;
  var clean = BASE.clean, has = BASE.has, faceFor = BASE.faceFor, sameWords = BASE.sameWords, ask = BASE.ask, dull = BASE.dull, storyPrompt = BASE.storyPrompt, checkStep = BASE.checkStep;

  function they(id) { var he = HE.indexOf(id) >= 0; return { he: he ? 'he' : 'she', his: he ? 'his' : 'her', him: he ? 'him' : 'her', His: he ? 'His' : 'Her' }; }
  function pickOne(list) { return list[Math.floor(Math.random() * list.length)]; }
  function skillText(place, age) { var s = skillSet(place, age); return 'THE SKILLS OF THIS STORY. They are fixed, and the whole story exists to practice them.\nMain skill: ' + s.main[0] + '. The captain ' + s.main[1] + '.\nMini skill 1: ' + s.mini[0][0] + '. The captain ' + s.mini[0][1] + '.\nMini skill 2: ' + s.mini[1][0] + '. The captain ' + s.mini[1][1] + '.\nNever name a skill in the story.\n'; }
  function about(id) { var k = root.KidventureKids.list.concat(root.KidventureKids.adults).filter(function (x) { return x.id === id; })[0]; return NAMES[id] + ' (' + they(id).he + ', ' + (JOBS[id] || (root.KidventureKids.list.indexOf(k) >= 0 ? 'a child' : 'a grown-up')) + ')'; }
  function stranger(text, cast) { return Object.keys(NAMES).some(function (id) { return cast.every(function (c) { return NAMES[c] !== NAMES[id]; }) && !/^(Mom|Dad|Grandma|Grandpa|Nurse)$/.test(NAMES[id]) && new RegExp('\\b' + NAMES[id] + '\\b').test(text); }); }
  // ---------------------------------------------------------------
  // NEW STORIES. The rooms, the people and everything to do with the hands are already there. Gemini only writes what happens.
  // ---------------------------------------------------------------
  var MAKE_MS = 20000;
  var PILOTS = ['copilot', 'copilotMaya', 'copilotNoah'], FIXERS = ['mechanic', 'mechanicEli', 'mechanicInes'], TOWER = ['control', 'controlNina', 'controlTheo'], CABIN = ['hostessNia', 'hostessElif', 'hostessSuki', 'steward'], GROUND = ['loader', 'fueler', 'marshal'];
  var KIDS = ['kai', 'zuri', 'mika', 'ravi', 'noor', 'finn', 'luna', 'diego', 'imani', 'bao', 'isla', 'malik', 'anya', 'tama', 'yara'];
  var BIG = ['grandma', 'nana', 'grandpa', 'dad', 'dadBald', 'dadBeard', 'mom', 'momCurly', 'momScarf', 'traveler1', 'traveler2', 'traveler3', 'traveler4', 'traveler5'];
  // What the child can do with the hands. for = when a captain does this, true = what is fixed in the picture, did = what the child has done then
  var CAN = {
    rain: { job: 'Get the plane ready. Do the steps in order.', light: 'switches', sky: 'storm', act: 'steps', task: { steps: ['belts', 'wipers', 'slow'] }, owl: 'Rain can shake the plane. So we get ready first. The switches are up here.', use: 'dark clouds and rain ahead. The captain turns on the belts light and the wipers, and flies slower', truth: 'The plane is in the air. Dark clouds and rain are ahead. It can shake a little, but it is safe when everybody sits with a belt on.', did: 'The captain turned on the belts light and the wipers, and now the plane flies slower.' },
    fog: { job: 'Get the plane ready. Do the steps in order.', light: 'switches', sky: 'fog', act: 'steps', task: { steps: ['lights', 'belts', 'slow'] }, owl: 'It’s hard to see anything in fog. So we get ready first. The switches are up here.', use: 'thick fog outside. The captain turns on the lights and the belts light, and flies slower', truth: 'The plane is in the air. It flies through thick fog, so nobody can see far. The screen in the cockpit still shows the way and the other planes.', did: 'The captain turned on the lights and the belts light, and now the plane flies slower.' },
    steer: { job: '{P} tells you where the big clouds are. Turn the wheel away from them.', light: 'copilot', sky: 'storm', act: 'steer', owl: 'We don’t fly into clouds like that. You steer, and {P} tells you where they are.', use: 'big clouds in the way. The captain steers the plane around them, and that takes a little longer', truth: 'The plane is in the air. Three big clouds were in the way. Flying around them took 10 more minutes. Now the sky is blue.', did: 'The captain steered the plane around three big clouds. The sky is blue again.' },
    omar: { job: 'Call {T} at flight control. Ask at least two things.', light: 'radio', sky: 'day', act: 'radio', task: { only: 'control', calls: 1, asks: 2 }, owl: '{T} at flight control sees all the planes from the ground. Call on the radio and ask!', use: 'something that only flight control on the ground can know. The captain calls {T} on the radio and asks', truth: 'The plane is in the air, and the weather around it is good.', did: 'The captain called {T} at flight control and asked.' },
    look: { job: 'Take the flashlight. Find three things that aren’t okay.', light: 'torch', act: 'look', owl: 'A captain looks at the whole plane before it flies. Take the flashlight!', use: 'a plane that flies soon. The captain looks at the whole plane with a flashlight and finds three small things that are not okay', truth: 'The plane stands in the hangar and flies soon. Three things are not okay: {FINDS}. {P} can put all three right. The plane does not fly before that.', did: 'The captain looked at the whole plane with a flashlight and found three things: {FINDS}.' },
    tires: { job: 'Check all three pairs of tires. Is the needle green or red?', light: 'tires', act: 'tires', task: { leave: true }, owl: 'A captain always checks the tires too. Look at each pair.', use: 'the tires before a flight. The captain checks the air in all three pairs, and one pair needs more', truth: 'The plane stands in the hangar and flies soon. One pair of tires needs more air. {P} can fill it. The plane does not fly before that.', did: 'The captain checked all three pairs of tires. Two needles were green. One was red: the {LOW} pair needs more air. It is only low, and not flat.' },
    flaps: { job: 'Check the parts of the plane that move. Does one of them stop too early?', light: 'mechanic', act: 'flaps', owl: 'Some parts of the wings and the tail move. A captain looks at each one before a flight.', use: 'the parts of the plane that move. The captain moves the flaps on both wings and the tail, watches each one, and one of them stops too early', truth: 'The plane stands in the hangar and flies soon. One part gets stuck: {STUCK} {P} can fix it. The plane does not fly before that.', did: 'The captain moved the flaps on both wings and the tail, and watched each one. One part gets stuck: {STUCK}' },
    check: { job: 'Check the three things on your list, one by one.', light: 'mechanic', act: 'check', owl: 'Three things are on your list: the fans, the lights and the tires. Let’s check them one by one.', use: 'the short check before every flight. The captain checks the big fans in the engines, the lights on the wings and the tires, and one of them is not okay', truth: 'The plane stands in the hangar and flies soon. One thing is not okay: {BAD} {P} can put it right. The plane does not fly before that.', did: 'The captain checked the fans, the lights and the tires. One thing was not okay: {BAD}' },
    weigh: { job: 'Weigh the suitcases. Choose the one that flies tomorrow.', light: 'scale', act: 'weigh', owl: 'The plane is almost full. It can only take 30 more kilos. Let’s weigh the suitcases.', use: 'suitcases that are too heavy together. The captain weighs all three and chooses one that has to fly tomorrow', truth: 'The plane can take only 30 more kilos. The three suitcases are too heavy together, so one of them has to fly tomorrow at 8 in the morning. All three people can fly today.', did: 'The captain weighed the three suitcases and chose that {K}’s suitcase flies tomorrow.' },
    ask: { job: 'Ask everyone what they know. Tap each person.', light: 'desk', act: 'ask', owl: 'Maybe the people here know more. Ask each of them.', use: 'something that nobody understands yet. Three people here each know one small part of it, and the captain asks them all', truth: 'It is 10:20 now, and the flight leaves at 10:30.', did: 'The captain asked everyone.' },
    late: { job: 'Find out why the flight is late. Look at the window and the board.', light: 'board', act: 'clues', owl: 'First find out why we have to wait. Look outside, and look at the flight board.', use: 'a flight that is late because of a storm. The captain looks out of the window and at the flight board', truth: 'The flight is late because of a storm at the airport. The wind is too strong. It is 10:00 now, and the plane leaves at 10:30, when the storm is gone. Everybody has a seat on the plane.', did: 'The captain saw the storm outside, and read 10:30 on the flight board.' }
  };
  var FITS = { cockpit: ['rain', 'fog', 'steer', 'omar', 'omar'], hangar: ['look', 'tires', 'check', 'flaps'], gate: ['weigh', 'ask', 'ask', 'late'] };
  var FINDS = { cover: 'a red cover is still on a little pipe', dent: 'the edge of one engine has a crack', door: 'a small door on the plane is open', nest: 'a bird made a nest in one engine', drops: 'something drips from one engine onto the floor', dirt: 'one window of the cockpit is dirty' };
  var STUCK = { left: 'the flaps on the left wing stop too early.', right: 'the flaps on the right wing stop too early.', tail: 'the tail does not move all the way to one side.' };
  var BAD = { fan: 'one of the big fans in the engines makes a strange noise.', lights: 'the green light on the wing stays off.', tires: 'one pair of tires needs more air.' };
  var KILOS = [[18, 15, 12], [16, 17, 9], [20, 16, 8], [19, 15, 10]];
  // How somebody who isn't in the room begins to speak
  var HELLO = { loader: 'This is Bruno. I load the suitcases. ', fueler: 'This is Olga. I fill the plane with fuel. ', marshal: 'This is Gus. I show the planes where to park. ' };
  CABIN.forEach(function (id) { HELLO[id] = 'This is ' + NAMES[id] + '. I’m with the passengers. '; });
  var JOBS = { loader: 'loads the suitcases, talks on the phone', fueler: 'fills the plane with fuel, talks on the phone', marshal: 'shows the planes where to park, talks on the phone', cafe: 'works in the café of the airport, talks on the phone' };
  PILOTS.forEach(function (id) { JOBS[id] = 'the second pilot, sits next to the captain'; }); FIXERS.forEach(function (id) { JOBS[id] = 'the mechanic, who can fix the plane'; }); TOWER.forEach(function (id) { JOBS[id] = 'works at flight control on the ground, talks on the radio'; }); CABIN.forEach(function (id) { JOBS[id] = 'takes care of the passengers in the plane, talks on the plane’s phone'; });

  // Our own stories, for when Gemini has no start. {P} = the first person, {C} = the second, {D} = the third, {T} = flight control, {K} = whose suitcase has to wait
  var OWN = {
    cockpit: [
      { can: 'rain', title: 'Hot Drinks', says: ['worried', 'I see dark clouds, Captain. It will be bumpy soon.'], c: 'I’m giving everyone hot tea right now.', after: ['thinking', 'The plane is ready. But {C} is still walking around with hot tea.'],
        truth: '{C} did not know that it would get bumpy. Many cups are still full.', ask: 'It gets bumpy soon, and {C} still has a lot of hot tea. What do you do?', options: [
          ['Ask {C} to stop and sit down', '{C}:smile|Okay. I’ll put the tea away and sit down too.', 'You thought about {C} and the hot tea. So nothing spilled, and nobody got hurt.'],
          ['Say nothing and hope it’s quick', '{C}:surprised|Whoa! The plane shook, and the tea fell over!', '{C} didn’t know that it would get bumpy. So the tea fell over.', 'Tell your team before it gets bumpy. Then they can get ready too.', 5],
          ['Tell {C} to hurry up', '{C}:worried|I’m faster now, but I’m still standing.', '{C} was faster, but still standing when it got bumpy.', 'Think about what is safe first. Sitting down is safer than being fast.', 4]] },
      { can: 'fog', title: 'Everything Is White', says: ['worried', 'Everything outside is white, Captain. I can’t see the airport.'], c: 'Everyone back here asks why it’s so white outside.', after: ['thinking', 'Good, now others can see our lights. But how do we find the airport?'],
        truth: 'The screen in the cockpit shows the way to the airport, also in fog. {P} was so busy with the window that {he} forgot to look at it.', ask: '{P} can’t see the airport. How do you find the way?', options: [
          ['Look at the screen together', '{P}:surprised|There it is! I only looked out of the window.', 'You and {P} used the screen. It showed you the way, even in fog.'],
          ['Fly lower to see more', '{P}:worried|Wait! We don’t know what is under us.', 'You wanted to fly lower, but you couldn’t see what was there. That isn’t safe.', 'When you can’t see, look at your screen or ask flight control. Don’t guess.', 6],
          ['Fly straight and hope for the best', '{P}:confused|But what if the airport isn’t straight ahead?', 'You guessed the way, and {P} got worried.', 'Before you go on, find out where you are. A screen or another person can help you.', 4]] },
      { can: 'steer', title: 'Three Big Clouds', says: ['surprised', 'Captain, there are three big clouds in our way!'], c: 'Everyone is sitting, with a belt on. You can go!', after: ['happy', 'We flew around all of them! But now we’re 10 minutes late.'],
        truth: 'One passenger has to catch another flight right after this one, and only {C} has heard about it.', ask: 'You’re 10 minutes late now. What do you do about it?', options: [
          ['Tell everyone that we’re late', '{C}:thinking|Good that you said it. One man has to catch another flight right after this one.', 'You told everyone about the 10 minutes. That’s how you heard about the man who needs help.'],
          ['Fly as fast as the plane can', '{P}:worried|Then we need much more fuel. And we can’t see new clouds in time.', 'You wanted to win back the 10 minutes. But flying that fast wasn’t a safe idea.', 'Being a little late is okay. Tell people about it, and then you can plan together.', 5],
          ['Don’t talk about it', '{C}:worried|They all look at the clock. And they keep asking me.', 'The passengers saw that you were late, but nobody told them why.', 'Say it early when something changes. Then people don’t have to guess.', 4]] },
      { can: 'omar', title: 'One More Circle', says: ['thinking', 'We’re almost there, Captain. But flight control says we can’t land yet.'], c: 'Everyone back here has packed their things already.', radio: [['Why can’t we land?', 'A plane with a flat tire is there. It is on the runway. Planes land on that long road. We have to pull it away first.'], ['How long does it take?', 'About 20 minutes. Maybe a little longer.'], ['Can we wait in the air?', 'Yes. Fly in a big circle. You have enough fuel for that.']], after: ['thinking', 'A plane is on the runway. Planes land on that long road. So we fly in a big circle. That takes 20 minutes, maybe more.'],
        truth: 'Some passengers are scared, because they see the same lake again and again and nobody told them why.', ask: 'You have to wait 20 minutes before you can land. What do you do first?', options: [
          ['Tell the passengers why we wait', '{C}:smile|That helps! Some of them were scared, because they saw the same lake three times.', 'You told the passengers why the plane flew in a circle. Then they weren’t scared anymore.'],
          ['Land now, but very carefully', '{P}:worried|But there’s a plane on the runway! We have no space.', 'You wanted to land, but the runway wasn’t free. That was dangerous.', 'Use what flight control tells you. Wait until there’s enough space.', 7],
          ['Fly in a circle and say nothing', '{C}:worried|Some of them are scared. They think that we’re lost.', 'Nobody told the passengers why you flew in a circle. So they got scared.', 'When you have to wait, tell people why and how long. Then they can stay calm.', 4]] }],
    hangar: [
      { can: 'look', title: 'The First Day', crew: 'cabin', says: ['smile', 'It’s my first day with this plane, Captain. Can you look at it too?'], c: 'Everyone wants to get in. Can they come?', after: ['worried', 'Oh, three things! I can fix them. But I need more time.'],
        truth: '{P} needs 30 minutes and was scared to say it, because the flight leaves in 20 minutes.', ask: 'The flight leaves in 20 minutes, and {P} looks worried. What do you do?', options: [
          ['Ask {P} how much time {he} needs', '{P}:smile|30 minutes. I was scared to say that on my first day.', 'You asked {P} about the time. So {he} could tell you the truth.'],
          ['Fly now and fix it later', '{P}:worried|No, Captain! This plane can’t fly like that.', 'You wanted to fly with three things that weren’t okay. That isn’t safe.', 'First everything has to be okay. Then the plane can fly, even if it’s late.', 7],
          ['Tell {P} to fix only one thing', '{P}:confused|Which one? All three have to be okay.', '{P} would have left two things as they were. The plane couldn’t fly like that.', 'Ask how long everything takes. Then the flight can wait until everything is okay.', 5]] },
      { can: 'flaps', title: 'The New Screw', says: ['smile', 'I was here all night, Captain. I think the plane is ready.'], c: '', after: ['worried', 'Oh no. I put a new screw in there last night. Maybe I did it wrong.'],
        truth: '{P} was very tired, because {he} worked all night alone. Another mechanic starts work in 10 minutes and can help.', ask: '{P} worked all night and is very tired. The part still gets stuck. What do you do?', options: [
          ['Ask {P} who else can help', '{P}:smile|Someone starts work in 10 minutes. Two of us see more than one.', 'You saw that {P} was tired, and you asked for help. So two people fixed it together.'],
          ['Tell {P} to fix it alone, quickly', '{P}:sad|I can try. But my eyes are really tired.', '{P} was too tired to do it alone. Then it’s easy to make another mistake.', 'When someone is tired, find a second person. Two people see more.', 5],
          ['Fly anyway and be careful', '{P}:worried|No, Captain! You need that part to land.', 'You wanted to fly with a part that gets stuck. That isn’t safe.', 'First everything has to work. Then the plane can fly, even if it’s late.', 7]] },
      { can: 'tires', title: 'The Cold Night', says: ['smile', 'I filled all the tires yesterday, Captain. They must be fine.'], c: '', after: ['confused', 'One pair needs air? But I filled them all yesterday!'],
        truth: 'The night was very cold. The big door of the hangar was open, and only this pair of tires stood in the cold air. In the cold the needle goes down. {P} did nothing wrong.', ask: '{P} filled the tires yesterday, and now one pair needs air. What do you do?', options: [
          ['Ask {P} what was different last night', '{P}:surprised|The big door was open, and this pair stood in the cold! In the cold, the needle goes down.', 'You asked what had changed. That’s how you and {P} found the reason.'],
          ['Say that {P} forgot this pair', '{P}:sad|I didn’t forget it. I even wrote it down.', 'You said it was {P}’s mistake before you knew the reason.', 'Ask first what could be the reason. Then nobody gets blamed for nothing.', 5],
          ['Fill them and tell nobody', '{P}:confused|Who filled these? Now my list isn’t right anymore.', '{P} didn’t know what you did. So the list wasn’t right.', 'Tell your team what you found and what you did. Then everyone knows the same.', 4]] },
      { can: 'check', title: 'Three Quick Checks', crew: 'cabin', says: ['thinking', 'This plane came back late last night. Can we check it together?'], c: 'We’re on our way to you, Captain.', after: ['thinking', 'I can fix that in 15 minutes. But the passengers are coming already.'],
        truth: 'The passengers cannot sit in the plane while {P} works on it. At the gate there are seats and drinks for them.', ask: '{P} needs 15 minutes, and the passengers are coming. What do you do?', options: [
          ['Let everyone wait at the gate', '{C}:smile|Good idea. They can sit there and drink something.', 'You let {P} work first. And the passengers had a good place to wait.'],
          ['Let everyone get in now', '{P}:worried|But I’m still working on the plane. That isn’t safe.', 'You let people into a plane that wasn’t ready.', 'First the plane has to be okay. After that, the passengers can get in.', 6],
          ['Fix it yourself, so it’s faster', '{P}:confused|Do you know how? I learned that for three years.', 'You wanted to do {P}’s job, but you didn’t learn it.', 'Give the job to the person who knows how. You can help with something else.', 4]] },
      { can: 'look', title: 'The Missing Part', crew: 'cabin', says: ['smile', 'This plane flew all night, Captain. Now it needs a good look.'], c: 'Everyone wants to fly at 3 o’clock.', after: ['thinking', 'I can fix all three today. But I also found a broken part inside. The new one comes tomorrow.'],
        truth: 'There is another plane in the next hangar. It is ready to fly, but nobody has asked about it yet.', ask: 'The new part comes tomorrow, but the passengers want to fly today. What do you do?', options: [
          ['Ask if there’s another plane', '{P}:happy|Yes! There’s one in the next hangar, and it’s ready.', 'You looked for another way. So the passengers could fly today in a safe plane.'],
          ['Fly without the new part', '{P}:worried|No, Captain. Without this part, the plane stays here.', 'You wanted to fly with a part that wasn’t okay. That isn’t safe.', 'If something isn’t safe, change the plan. There’s often another way.', 7],
          ['Tell everyone to come back tomorrow', '{C}:sad|Everyone? Some of them have to be there today.', 'You sent everyone home too early. Nobody had looked for another way.', 'Before you say no, ask your team if someone has an idea.', 4]] }],
    gate: [
      { can: 'weigh', title: 'Boots and a Present', says: ['worried', 'Someone said that the plane is too full. Is that true?'], c: 'We all have big suitcases.', about: ['There’s a birthday present in there. The party is tomorrow afternoon.', 'My boots are in there. I need them next week.', 'My camera is in there. I need it for work in two days.'],
        truth: '{K} thinks that the suitcase could get lost, because nobody said how it gets to Sunny Island.', ask: '{K} wants to know why it’s this suitcase. What do you say?', options: [
          ['“Without it, we’re light enough. It flies tomorrow at 8.”', '{K}:thinking|Okay, now I get it. And who brings it to me then?', 'You told {K} the reason and the time. That made it easier to say yes.'],
          ['“That’s just how it is today.”', '{K}:cross|But why? You have to have a reason.', '{K} had a real question, and you didn’t answer it.', 'Say why, and say what happens next. Then people can understand your choice.', 5],
          ['“Don’t worry, it flies today too.”', '{K}:confused|But it’s standing over there. So that isn’t true!', 'You said something that wasn’t true. {K} noticed it right away.', 'Tell the truth, even when it’s not nice to hear. People can plan with it.', 6]] },
      { can: 'ask', title: 'The Wrong Suitcase', says: ['worried', 'This isn’t my suitcase! It only looks like mine.'], c: 'Oh no! Who has yours, then?', clue: ['Mine has a red ribbon on it. This one doesn’t.', 'I saw a woman in a yellow coat. Her suitcase had a red ribbon on it.', 'A woman in a yellow coat walked past me. She went to Gate 6.'], after: ['surprised', 'So the woman in the yellow coat has my suitcase, and she’s at Gate 6!'],
        truth: 'The woman in the yellow coat has not noticed it yet. Her plane at Gate 6 leaves in 20 minutes.', ask: 'The woman at Gate 6 has {P}’s suitcase, and her plane leaves soon. What do you do?', options: [
          ['Call Gate 6 right now', '{P}:happy|They found her! She didn’t notice it. She’s bringing it back.', 'You called Gate 6 right away. So {P} got the suitcase back in time.'],
          ['Run to Gate 6 yourself', '{C}:worried|Wait, Captain! Our plane leaves soon too. We need you here.', 'You wanted to help, but then nobody was here for your own flight.', 'Think about who can do it faster. A phone is often faster than running.', 4],
          ['Tell {P} to buy new things', '{P}:sad|But I can’t buy my old photos again.', '{P} needed help, and you gave up too early.', 'Use what you just found out. You knew where the suitcase was.', 6]] },
      { can: 'late', title: 'Standing in Line', says: ['confused', 'It’s time to fly. Why does nobody open the door?'], c: 'I’ve been standing in line for an hour. My legs hurt.', after: ['thinking', 'Oh, a storm. So we wait 30 minutes.'],
        truth: '{C} is scared to miss the flight and does not dare to sit down.', ask: '{C} is still standing, and that hurts. What do you tell everyone?', options: [
          ['“Sit down. I’ll call you when we go.”', '{C}:smile|Really? I was scared that I’d miss the flight.', 'You told everyone what happens next. So {C} could finally sit down.'],
          ['“Stay in line. Then we’ll be fast.”', '{C}:sad|30 more minutes? My legs really hurt.', 'You thought about being fast. But {C} couldn’t stand any longer.', 'Look at how people are doing. When there’s time, they can sit down.', 5],
          ['“You can all do what you want.”', '{P}:confused|Can I go to the café, then? How do I know when we go?', 'Nobody knew what to do, because you didn’t say it clearly.', 'Tell people where to wait, and how they’ll know when it’s time.', 4]] },
      { can: 'ask', title: 'Two Different Times', says: ['confused', 'My phone says 11:30, but the board says 10:30. When do we fly?'], c: 'My phone says 10:30!', clue: ['My message came last night. It says 11:30.', 'I got a new message this morning. It says 10:30.', 'A man in the café thinks that we fly at 11:30. He’s eating pancakes.'], after: ['worried', 'So my message was old! And the man in the café doesn’t know it.'],
        truth: 'The flight was moved to an earlier time in the morning, and not everybody got the new message.', ask: 'The man in the café thinks he has one more hour. What do you do?', options: [
          ['Say the new time on the microphone', '{D}:happy|Look, there he comes! He even left his pancakes.', 'You told the whole airport the new time. So the man came to the gate.'],
          ['Leave without him', '{D}:sad|But he got the wrong time. That’s not his fault.', 'The man didn’t know the new time, and nobody told him.', 'Before you leave, make sure that everyone got the message.', 6],
          ['Wait and see if he comes', '{C}:worried|It’s 10:20 already! He doesn’t know that he has to hurry.', 'You waited, but the man couldn’t know that he was late.', 'Don’t just wait. Tell the person who needs to know.', 4]] }]
  };

  function mine() { try { return JSON.parse(root.localStorage.getItem('kidventure-pilot-stories')) || []; } catch (e) { return []; } }
  var used = mine(), newest = []; if (!Array.isArray(used)) used = [];
  function remember(name, can) { used = used.concat(name + '|' + can).slice(-14); try { root.localStorage.setItem('kidventure-pilot-stories', JSON.stringify(used)); } catch (e) { /* private window */ } }
  function lastCan() { return String(used[used.length - 1] || '').split('|')[1]; }
  function pickOne(list) { return list[Math.floor(Math.random() * list.length)]; }
  function few(list, n) { return mix(list.slice()).slice(0, n); }
  // Who is in the story, and what is different in the room this time. The room itself stays the same.
  // What a problem in the air can be about, so that it is always the captain's own work and not always the same
  var lastArea = '', IN_THE_AIR = ['a change of the plan because of the weather outside, and what the passengers think that it means', 'what the passengers believe about something that they see, hear or feel because of the weather outside', 'something that the passengers want to do right now, although the flight asks for something else first', 'something ordinary that the crew does because of the weather, and how the passengers understand it', 'what the passengers do because nobody has told them yet what is going on outside'];
  var THIS_TIME = {
    hangar: ['what the passengers believe because they saw or heard something ordinary at this plane, and that is not so', 'something ordinary that the person on the phone does not know about this check, and what they tell the passengers or do because of it', 'what the waiting passengers do because nobody has told them yet what happens in the hangar', 'something that the person on the phone wants to do for the waiting passengers, and what they do not know about it'],
    gate: ['how the waiting changes the day of one person, and what they could do about it', 'something that a passenger believes about flying, or about the place where the plane goes, and that is not so', 'somebody who does not dare to get on, and what they think will happen', 'something that a passenger left somewhere, forgot or packed, and needs before the plane goes', 'something that a passenger wants to do before the flight, and the reason why it matters to them']
  };
  // The child chooses whose suitcase waits, so the story is about all of them and never about one suitcase
  var ANY_SUITCASE = ['what the passengers believe will happen to a suitcase that flies alone tomorrow, and that is not so', 'what the passengers think about how a suitcase gets chosen, and that is not so', 'something that nobody has told the passengers about the suitcase that comes tomorrow, and what they do because of it'];
  // Everybody tells what they know, so a lost thing would be found by that alone and nothing would be left
  var ALL_ASKED = ['something that a passenger believes about flying, or about the place where the plane goes, and that is not so. Nothing is lost, and nobody looks for a thing', 'somebody who does not dare to get on, and what they think will happen. Nothing is lost, and nobody looks for a thing', 'something that one passenger understood in their own way, and what they do because of it. Nothing is lost, and nobody looks for a thing'];
  // How a small story in the air fits together
  var AIR = {"title":"The Quiet Engines","facts":"The plane has to fly slower, because two other planes land first. Slow engines are quiet. The passengers hear that, and they think that the engines have stopped.","truth":"The passengers think that the engines have stopped, because it is so quiet now.","issue":"The passengers call the crew again and again and do not sit back.","part":"The captain learns that two planes land first.","left":"The passengers still do not sit back, although the plane is fine and only waits for its turn to land.","first":"We have to fly slower now, Captain. Nobody has told us why.","other":"The passengers call me again and again. They don’t sit back.","after":"Two planes land first, and then it is our turn. But the passengers still don’t sit back.","goals":["Find out why the passengers do not sit back.","Tell them why it is so quiet.","Everybody sits back, and the plane can land."]};
  function newPlot(place, can, crew) {
    can = can || pickOne(FITS[place].filter(function (c) { return c !== lastCan(); }));
    var w = CAN[can], plot = { can: can, sky: w.sky }, cast;
    if (place === 'cockpit') { cast = [pickOne(PILOTS), pickOne(CABIN)]; plot.copilot = cast[0]; if (can === 'omar') { plot.tower = few(TOWER, 2); cast.push(plot.tower[0]); } }
    if (place === 'hangar') { cast = [pickOne(FIXERS), pickOne(crew === 'cabin' || Math.random() < 0.6 ? CABIN : GROUND)]; plot.mechanic = cast[0]; if (can === 'look') plot.finds = few(Object.keys(FINDS), 3); if (can === 'check') plot.bad = pickOne(Object.keys(BAD)); plot.low = can === 'tires' || plot.bad === 'tires' ? pickOne(['left', 'front', 'right']) : can === 'flaps' ? pickOne(Object.keys(STUCK)) : 'none'; }
    if (place === 'gate') { do { cast = few(KIDS, 1 + Math.floor(Math.random() * 2)); cast = mix(cast.concat(few(BIG, 3 - cast.length))); } while (cast.some(function (a, i) { return cast.some(function (b, j) { return i !== j && NAMES[a] === NAMES[b]; }); })); plot.kilos = mix(pickOne(KILOS).slice()); }
    if (place === 'cockpit') { plot.area = pickOne(IN_THE_AIR.filter(function (a) { return a !== lastArea; })); lastArea = plot.area; }
    else if (THIS_TIME[place]) { plot.area = pickOne((can === 'weigh' ? ANY_SUITCASE : can === 'ask' ? ALL_ASKED : THIS_TIME[place]).filter(function (a) { return a !== lastArea; })); lastArea = plot.area; }
    plot.cast = cast; return plot;
  }
  // The names and the fixed things in our own sentences
  function filler(plot) {
    var P = plot.cast[0], C = plot.cast[1], D = plot.cast[2], w = they(P), map = { P: NAMES[P], C: NAMES[C], D: NAMES[D], T: plot.tower ? NAMES[plot.tower[0]] : '', he: w.he, his: w.his, him: w.him, FINDS: (plot.finds || []).map(function (f) { return FINDS[f]; }).join(', '), BAD: BAD[plot.bad], STUCK: STUCK[plot.low], LOW: plot.low };
    return function (t) { return String(t).replace(/\{(P|C|D|T|he|his|him|FINDS|BAD|STUCK|LOW)\}/g, function (x, k) { return map[k]; }); };
  }
  // From a start (ours or Gemini's) to a story that the game can play. It has the same form as a ready story.
  function toPart(s, place, age, plot) {
    var P = plot.cast[0], C = plot.cast[1], can = CAN[plot.can], fill = filler(plot), away = place !== 'gate', keyed = plot.can === 'weigh';
    function line(t) { var cut = t.indexOf('|'), a = t.slice(0, cut).split(':'), id = { '{P}': P, '{C}': C, '{D}': plot.cast[2] }[a[0]] || a[0]; return id + ':' + a[1] + '|' + fill(t.slice(cut + 1)); }
    var lines = [['teacher', '{P} wants to talk to you. Tap {P}!', 'smile'], [P, s.says[1], s.says[0]]].concat(s.c ? [[C, (away ? HELLO[C] : '') + s.c, s.cMood || 'thinking']] : []).concat([['teacher', can.owl, 'smile']]).map(function (l) { return [l[0], fill(l[1]), l[2]]; });
    var moods = {}; plot.cast.forEach(function (id, i) { moods[id] = i ? 'thinking' : s.says[0]; });
    var task = Object.assign({}, can.task), scene = { copilot: plot.copilot, mechanic: plot.mechanic, tower: plot.tower, sky: plot.sky, finds: plot.finds, bad: plot.bad, low: plot.low, kind: plot.can };
    if (place === 'gate') scene.people = plot.cast.map(function (id, i) { return { id: id, name: NAMES[id], kg: plot.kilos[i], about: fill((s.about || [])[i] || ''), clue: [i ? 'smile' : 'thinking', fill((s.clue || [])[i] || '')] }; });
    if (plot.tower) scene.room = { hello: ['Hello, Captain! This is ' + NAMES[plot.tower[0]] + '. What do you want to know?'], ask: (s.radio || []).map(function (r) { return [fill(r[0]), [fill(r[1])]]; }) };
    var after = keyed ? plot.cast.map(function (id) { return id + ':surprised|My suitcase can’t fly today? Why mine?'; }) : [P + ':' + s.after[0] + '|' + fill(s.after[1])];
    var facts = [fill(can.truth), fill(s.facts || lines.filter(function (l) { return l[0] !== 'teacher'; }).map(function (l) { return NAMES[l[0]] + ' says: ' + l[1]; }).join(' '))];
    if (s.about) facts.push(plot.cast.map(function (id, i) { return NAMES[id] + '’s suitcase is ' + plot.kilos[i] + ' kilos. ' + NAMES[id] + ' says about it: ' + fill(s.about[i]); }).join(' '));
    var did = fill(can.did) + (s.clue ? ' ' + plot.cast.map(function (id, i) { return NAMES[id] + ' said: ' + fill(s.clue[i]); }).join(' ') : '') + (s.radio ? ' The captain heard at least two of these answers, maybe not all three: ' + s.radio.map(function (r) { return fill(r[0]) + ' ' + fill(r[1]); }).join(' ') : '');
    return {
      title: s.title, can: plot.can, keyed: keyed, main: s.issue ? fill(s.issue) : '', left: s.left ? fill(s.left) : '', truth: fill(s.truth), facts: facts.join(' '), did: did, goals: s.goals || ['Find out what is really going on.', 'Decide what is safe and fair.', 'Tell the people whom it touches what happens next.'], cast: plot.cast, own: s.options ? 'q1' : '', askFirst: false,
      words: { start: lines.map(function (l) { return [l[0], l[1]]; }), job: fill(can.job), after: after, first: 'q1', acts: {}, close: 'teacher:smile|Let’s look at what you did.', more: 'Before you decide, ask one more question. It helps at home and at school too.',
        q: { q1: { ask: s.ask ? fill(s.ask) : '', options: (s.options || []).map(function (o) { var c = { say: fill(o[0]), then: [line(o[1])], next: 'ai' }; if (o[3]) { c.tricky = fill(o[2]); c.tip = fill(o[3]); c.hurt = o[4]; } else { c.well = fill(o[2]); c.helped = 4; } return c; }) } } },
      stage: { act: can.act, task: task, keys: keyed ? plot.cast.slice() : ['all'], dress: {}, people: plot.cast, beats: lines.map(function (l, i) { return { light: l[0] === 'teacher' ? (i ? can.light : P) : l[0], mood: l[2], people: i ? undefined : moods }; }) },
      scene: scene, skills: skillSet(place, age)
    };
  }
  // The child has chosen whose suitcase waits. From now on the story is about this person.
  function chosen(made, key) {
    var t = JSON.stringify({ words: made.words, truth: made.truth, did: made.did, facts: made.facts }).replace(/\{K\}(:\w+\|)/g, key + '$1').replace(/\{K\}/g, NAMES[key]);
    Object.assign(made, JSON.parse(t)); made.words.after = made.words.after.filter(function (l) { return l.indexOf(key + ':') === 0; }); made.stage.keys = [key];
  }
  // Our own start, made the same way as the ones from Gemini
  // Our own start, in the form of a start by Gemini, so the rest can be written for it too
  function begunBy(made, prompt, age) {
    var said = made.words.start.filter(function (l) { return NAMES[l[0]]; }).map(function (l) { return l[1].replace(/^This is [^.]*\. (I[’']m [^.]*\. )?/, ''); }), open = (String(((made.words.q || {}).q1 || {}).ask || '').match(/[^.!?]+[.!]/g) || []).join('').trim();
    return { prompt: prompt, age: age, cast: made.cast, waits: Boolean(made.askFirst), data: { did: made.did, title: made.title, facts: made.facts, truth: made.truth, issue: said.join(' '), left: open || 'What is still open is the reason behind it, and what is good from now on.', start: made.words.start.map(function (l) { return (NAMES[l[0]] || 'The owl') + ': ' + l[1]; }), after: made.words.after[0].split('|')[1] } };
  }
  function ownStart(place, age) {
    function name(u) { return u.split('|')[0]; }
    var fresh = OWN[place].filter(function (s) { return used.every(function (u) { return name(u) !== s.title; }); });
    if (!fresh.length) fresh = OWN[place].slice().sort(function (a, b) { return used.map(name).lastIndexOf(a.title) - used.map(name).lastIndexOf(b.title); }).slice(0, 2);
    var other = fresh.filter(function (s) { return s.can !== lastCan(); }), s = pickOne(other.length ? other : fresh);
    remember(s.title, s.can); var plot = newPlot(place, s.can, s.crew), made = toPart(s, place, age, plot); if (!made.keyed) made.begun = begunBy(made, startPrompt(place, age, plot), age); return made;
  }

  // ---------------------------------------------------------------
  // WHAT WE TELL GEMINI FOR A NEW STORY
  // ---------------------------------------------------------------
  function startPrompt(place, age, plot) {
    var fill = filler(plot), P = NAMES[plot.cast[0]], C = NAMES[plot.cast[1]], names = plot.cast.map(function (id) { return NAMES[id]; }), most = { '6-8': 10, '9-10': 15, '11-12': 20 }[age], can = CAN[plot.can], keyed = plot.can === 'weigh', away = place !== 'gate';
    return BASE.seenFirst(HEADER + 'WRITE THE START OF A NEW STORY.\n\n' + skillText(place, age) + CAPTAIN +
      '\nMake up any everyday problem that a real captain can have in ' + ROOM[place] + ', as long as the child needs these three skills to solve it. Choose what is going on, how it began, and what matters to each person today. It is small, and a child who has never been in a plane understands it. The simpler the story, the better.\n' +
      (used.length ? 'STORIES THAT WERE PLAYED ALREADY: ' + used.map(function (u) { return u.split('|')[0]; }).concat(newest).slice(-16).join(' / ') + '. This one must be a really different story: another problem, another reason, another question behind it.\n' : '') +
      '\nWHO IS IN THE STORY: ' + plot.cast.map(about).join(', and ') + '. And Captain Eva. No other names of people or places, and nobody else comes in.\n' +
      'THIS IS FIXED, because the picture shows it: ' + fill(can.truth).replace(/\{K\}/g, 'one person') + (place === 'gate' ? ' This is Gate 4. Every door, light, clock, screen and machine here works as it should, so the trouble is never about one of them: it is about what a person believes, needs, forgot or does not dare. Everybody knows what time it is. The passengers do not quarrel, and their seats are fixed. The captain gives them what a captain can give: the truth about the flight, a decision, or a little time.' : '') + ' The flight goes to Sunny Island.' + (place === 'hangar' ? ' ' + P + ' and ' + C + ' are grown-ups who like their work and get on well: they never quarrel or blame each other, and the captain talks with them about the plane and the flight.' : '') + (place === 'cockpit' ? ' The captain sits in the cockpit until the plane has landed: from there the captain looks, steers, talks with ' + P + ', and calls on the phone or the radio. Whatever has to be done in the cabin is done by ' + C + '. ' + P + ' and ' + C + ' are grown-ups who know their work and do it well. So a wish, a worry or a wrong idea belongs to the passengers, and ' + C + ' tells the captain about it. The plane itself is in good order, nothing touches it from outside, and high up there is only sky, weather and other planes.' + (can.act === 'radio' ? ' Flight control knows the weather, the runway and the other planes, and nothing about the people in this plane. So THE REASON is not in the answers on the radio: it is about the passengers, and the child finds it out after the call.' : '') : '') + '\n' +
      (plot.area ? 'THIS TIME IT IS ABOUT: ' + plot.area + '.\n' : '') +
      'RIGHT AFTER THE START THE CHILD DOES THIS WITH THE HANDS: "' + fill(can.job) + '" It is for ' + fill(can.use) + '. What the people say in the start must lead to it, but nobody says yet what the child will find there. Captain Eva explains it herself with these words: ' + JSON.stringify(fill(can.owl)) + '\n' +
      '\nFILL IN THESE FIELDS IN THIS ORDER. Each one follows from the ones before it, and they never disagree.\n' +
      'title: 2 to 4 words.\n' +
      'facts: 2 or 3 sentences for yourself. What really happened: what is wrong, how it began, and what each person wants today. It includes what is fixed. What is fixed stays the cause of what is fixed. One small reason explains what the people do about it or need because of it, and it could really happen. The captain finds this step by step.\n' +
      'truth: that small reason, in one sentence. It is why a person here does, needs or believes something. It is not a secret: nobody has asked about it yet. It is never one of the fixed things, and it is more than the issue in other words: it tells what a person here did, needs or believes, ' + (place === 'cockpit' ? 'and here that is the passengers: something ordinary happened outside or in the plane, and they understand it in their own way, or it matters for their day' : place === 'hangar' ? 'and that is the passengers or the person on the phone. The mechanic did good work and has nothing to hide' : 'and that person is one of those who speak in the start') + '. When the work with the hands already shows why the plane waits, that is known then, and the reason is about the person: what the waiting means for them, or what they think because of it. It changes what the captain should do, and the child can find it out by using the main skill.' + (plot.can === 'weigh' ? ' The child chooses whose suitcase waits, and you do not know which one. So "truth", "left" and "goals" are about the passengers together and name none of the three people.' : '') + '\n' +
      'key: the one word from "truth" that gives the reason away. In the example below it is ' + (place === 'cockpit' ? '"stopped"' : '"wrench"') + '. Nobody says this word before, and no field above tells what somebody thinks, believes or is afraid of.\n' +
      'issue: the problem as everyone can see it, in one plain sentence, as short as LANGUAGE says. A child who hears only this sentence can say what the problem is and whom it touches. It does not tell the cause, and it does not tell what the child will find in the activity.\n' + BASE.LEFT +
      'first: what ' + P + ' says to the captain first. It says the issue in ' + P + '\'s own words, so that a child knows at once what is going on.\nfirstMood: one of worried, thinking, confused, surprised, sad. Someone with a problem never smiles.\n' +
      'other: what ' + C + ' says then. What they see now, or what ' + C + ' needs because of the same problem. They do not know the reason, and do not say it.' + (away ? ' ' + C + ' is not in this room and talks on the phone. The name is said already, so begin with the message.' : '') + '\n' +
      (plot.can === 'omar' ? 'radio: 3 things that the captain can ask ' + NAMES[plot.tower[0]] + ', and the answers. ask = a short question about the issue, 7 words at most. answer = what flight control sees or knows about it, in one or two short sentences. Every answer helps to decide, and together they do not say what to do. The child may ask only two of the three, in any order, so every answer makes sense on its own.\n' : '') +
      (plot.can === 'ask' ? 'clues: what each person knows, one short line for each, in this order: ' + names.join(', ') + '. Each one knows another small part. All three together show what is going on. The child can tap the people in any order, so every line makes sense on its own and does not answer another line.\n' : '') +
      (keyed ? 'suitcases: what each person says about their suitcase, one or two short sentences for each, in this order: ' + names.map(function (n, i) { return n + ' (' + plot.kilos[i] + ' kilos)'; }).join(', ') + '. It tells what is inside and exactly when it is needed. The three times are different, so that a child can compare them. Nothing alive, nothing dangerous and no medicine is inside. The child chooses which suitcase waits. So facts, truth and goals are true for each of the three, and every suitcase can still come in time when it flies tomorrow at 8 in the morning.\n' : '') +
      (keyed ? '' : 'after: what ' + P + ' says when the job is done. It says in plain words what is known now. What the child just found is only found, not fixed yet, unless it is written that it is fixed. The line leads to "left".' + (plot.can === 'omar' ? ' It says again, in short, what everyone must know from the radio, because the child may not have asked it.' : '') + '\nafterMood: smile, thinking, worried or surprised.\n') +
      'goals: 3 short steps towards "left" that the captain should reach after the work with the hands. None of them does that work again. In order: what gets found out about it, what gets decided or done about it, and what shows that it is solved. After each one the story is in a new place. The first needs the main skill, the others need the mini skills.\n' +
      (place === 'cockpit' ? BASE.EXAMPLE.slice(0, BASE.EXAMPLE.lastIndexOf('{"title"')) + JSON.stringify(AIR) + '\n' : BASE.EXAMPLE) + '\n' + BASE.WHOLE + CLEAR + 'LANGUAGE: ' + LANGUAGE[age] + '\nEach line is at most ' + most + ' words' + (plot.can === 'omar' ? ', only "after" may have ' + (most + 6) : '') + ', and the line of one person never repeats what somebody else said. Words that only people at an airport know are explained or left out. No emojis. No exclamation marks unless someone is really excited. Nobody has to say "captain" to the player: they say "you".\n' +
      '\nReturn only JSON in this form:\n{"title":"","facts":"","truth":"","key":"","issue":"","part":"","left":"","first":"","firstMood":"","other":"",' + (plot.can === 'omar' ? '"radio":[{"ask":"","answer":""},{"ask":"","answer":""},{"ask":"","answer":""}],' : '') + (plot.can === 'ask' ? '"clues":["","",""],' : '') + (keyed ? '"suitcases":["","",""],' : '"after":"","afterMood":"",') + '"goals":["","",""]}');
  }
  // Gives back a story that can be played, or null
  // Nobody speaks about themselves by name, and a clock is never the reason
  function amiss(d, plot) {
    function own(x, id) { return new RegExp('\\b' + NAMES[id].replace('.', '\\.') + '\\b').test(String(x || '').replace(/\b(this is|I am|I’m|I'm) [A-Z]\w+/gi, '')); }
    if (own(d.first, plot.cast[0]) || own(d.after, plot.cast[0])) return NAMES[plot.cast[0]] + ' says "first" and "after", and does not speak about themselves by name: people say "I" and "my".';
    if (own(d.other, plot.cast[1])) return NAMES[plot.cast[1]] + ' says "other", and does not speak about themselves by name: people say "I" and "my".';
    if (/\b(clocks?|watch|watches|o[’']clock|10:\d\d)\b/i.test(String(d.truth))) return 'The reason is about a clock or about reading the time. Everybody here knows what time it is and when the plane leaves. Take another reason.';
    return '';
  }
  // The word that gives the reason away stands in nothing that is said before the child asks. Only asked about a first try
  function leaks(d, plot) {
    d = d || {};
    if (plot.can === 'weigh' && plot.cast.some(function (id) { return new RegExp('\\b' + NAMES[id].replace('.', '\\.') + '(?![a-z])').test([d.truth, d.left].join(' ')); })) return 'The child chooses whose suitcase waits, so "truth", "left" and "goals" are about the passengers together and name none of them.';
    return BASE.leaks(d);
  }
  function checkStart(d, place, age, plot) {
    if (!d || typeof d !== 'object' || amiss(d, plot)) return null;
    var long = age === '6-8' ? 110 : 170, s = { title: clean(d.title, 40).replace(/[."“”]/g, ''), facts: clean(d.facts, 500), truth: clean(d.truth, 240), left: clean(d.left, 220), issue: clean(d.issue, 190), goals: (Array.isArray(d.goals) ? d.goals : []).map(function (g) { return clean(g, 160); }).filter(Boolean).slice(0, 3) }, bad = false;
    function say(x, most) { var t = clean(x, most || long).replace(/^["“”']+|["“”']+$/g, ''); if (!t || /…$/.test(t) || /[{}]/.test(t) || stranger(t, plot.cast) || PASSENGER.test(t)) bad = true; return t; }
    function one(x, list, or) { x = String(x || '').toLowerCase().trim(); return list.indexOf(x) >= 0 ? x : or; }
    function three(list, each) { list = Array.isArray(list) ? list.slice(0, 3) : []; if (list.length < 3) bad = true; return list.map(each); }
    var first = say(d.first); s.says = [one(d.firstMood, ['worried', 'thinking', 'confused', 'surprised', 'sad'], 'worried'), first];
    s.c = say(d.other).replace(new RegExp('^(hello|hi)?[,! ]*(captain)?[,!. ]*this is ' + NAMES[plot.cast[1]] + '[^.!?]*[.!?] *', 'i'), ''); if (!s.c) bad = true; s.cMood = faceFor(s.c, 'thinking');
    if (plot.can === 'omar') s.radio = three(d.radio, function (r) { r = r || {}; return [say(r.ask, 70), say(r.answer, 170)]; });
    if (plot.can === 'ask') s.clue = three(d.clues, function (c) { return say(c); });
    if (plot.can === 'weigh') { s.about = three(d.suitcases, function (c) { return say(c, 130); }); s.after = ['surprised', '']; }
    else { var a = say(d.after); s.after = [faceFor(a, one(d.afterMood, ['smile', 'thinking', 'worried', 'surprised', 'happy'], 'thinking')), a]; }
    if (bad || !s.title || !s.facts || !s.truth || s.goals.length < 3) return null;
    return s;
  }
  // What stands in the room, so that nothing in the words goes against the picture

  var LEVELS = { yes: 'you’ve got it', partly: 'you’re getting there', 'not yet': 'let’s keep trying' };
  var Listener = root.SpeechRecognition || root.webkitSpeechRecognition;
  var running = null;
  function stop() { if (running) running.end(); running = null; }

  function start(box, options) {
    stop();
    var o = options, T = root.PilotScenes, scene = null, game = null, alive = true, ear = null, age = /^(9-10|11-12)$/.test(o.age) ? o.age : '6-8';

    var safe = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }).replace(/X-rays?/g, '<span style="white-space:nowrap">$&</span>'); };
    function $(s) { return box.querySelector(s); }
    function hush() { if (root.speechSynthesis) root.speechSynthesis.cancel(); }
    function closeScene() { hush(); quiet(); root.scrollTo({ top: 0, behavior: 'instant' }); if (scene) scene.stop(); scene = null; game = null; }
    function frame(label, action, side, big) {
      box.innerHTML = '<div class="cq-screen">' + o.top(label, action) + '<div class="story-two"><div class="story-stage"></div><div class="story-side' + (big ? ' is-big' : '') + '" aria-live="polite">' + side + '</div></div></div>';
      o.onNav();
      var rooms = $('[data-nav-action="rooms"]'); if (rooms) { rooms.onclick = pick; }
    }
    // The whole owl, with what she says in a bubble
    function whole(mood) { return T.teacherFace(mood || 'smile').replace(/viewBox="[^"]*"/, 'viewBox="-14 -14 268 246"'); }
    // Everybody who is talking, with their words in a bubble
    function talk(list) {
      return '<div class="story-talk' + (list.length > 1 ? ' is-more' : '') + '">' + list.map(function (l) {
        return '<div class="story-owl' + (l.who === 'teacher' ? '' : ' is-child') + '">' + (l.who === 'teacher' ? whole(l.mood) : child(l.who, l.mood)) + '<div class="story-bubble"><b>' + (NAMES[l.who] || 'Captain Eva') + '</b>' + l.words.map(function (w) { return '<p>' + safe(w) + '</p>'; }).join('') + '</div></div>';
      }).join('') + '</div>';
    }
    function child(who, mood, arms) { // the same pose and the same clothes as in the big picture
      var on = (game && game.dress[who]) || {};
      var art = T.dressed(root.KidventureKids.svg(who, { mood: mood || 'smile', arms: arms || on.arms, sleeves: 'long' }).replace('</svg>', ''), on.wear) + '</svg>';
      return art.replace(/viewBox="[^"]*"/, 'viewBox="-148 -157 336 368"'); // wide enough for every child, arm and little sign
    }
    function read(list) { return list.reduce(function (all, l) { return all.concat(l.words); }, []); }

    function door() {
      closeScene();
      frame('Back to Jobs', 'select', '<h1>This is the airport.</h1><p>Your plane is waiting for you.</p><button type="button" class="button button-yellow button-large" data-open>Open the doors</button>', true);
      var going = false;
      scene = T.play($('.story-stage'), 'door', { onTap: function (id) {
        if (going || id !== 'door') return; going = true;
        setTimeout(function () { var s = alive && $('.story-stage svg'); if (s) s.classList.add('zooming'); }, 650);
        setTimeout(function () { if (alive && $('[data-open]')) pick(); }, 1050);
      } });
      $('[data-open]').onclick = function () { if (!going) $('[data-thing=door]').dispatchEvent(new MouseEvent('click', { bubbles: true })); };
    }

    function pick() {
      closeScene();
      // The same page as in the Teacher job. This page looks the same in every job; only the pictures and words are different.
      box.innerHTML = '<div class="cq-screen">' + o.top('Back to Jobs', 'select') +
        '<div class="story-hello">' + whole('happy') + '<div><h1>Where should we start?</h1><p>You are the captain today! I’m Captain Eva, your helper. Pick a room.</p></div></div>' +
        '<div class="story-rooms">' + T.places.filter(function (p) { return p.bubble; }).map(function (p) {
          var ready = part(p.id, age);
          return '<button type="button" class="story-room' + (ready ? '' : ' is-later') + '" data-room="' + p.id + '"' + (ready ? '' : ' disabled') + '><span class="story-room-picture" aria-hidden="true">' + small(p) + '</span><b>' + ((part(p.id, age) && T.bubble(p.id, age)) || p.bubble) + '</b><span>' + (ready ? card(p.id, age)[0] : 'We’re still working on this room.') + '</span></button>';
        }).join('') + '</div><div class="story-new"><p role="status">Want something different?</p><button type="button" class="button button-yellow" data-new>Make a new story</button></div></div>';
      o.onNav();
      $('[data-new]').onclick = function () { create(anyRoom()); };
      box.querySelectorAll('[data-room]').forEach(function (b) { b.onclick = function () { room(b.getAttribute('data-room')); }; });
    }

    // A little picture of the room. The children only smile here, so it does not tell the story.
    function small(p) {
      var div = document.createElement('div'); div.innerHTML = T.svg(p.id, { age: part(p.id, age) ? age : '6-8' });
      div.querySelectorAll('.ck-tag, .gt-tags, .gt-q').forEach(function (t) { t.remove(); });
      div.querySelectorAll('[tabindex],[role],[data-tap],[data-thing]').forEach(function (t) { ['tabindex', 'role', 'data-tap', 'data-thing', 'aria-label', 'style'].forEach(function (a) { t.removeAttribute(a); }); t.classList.remove('scene-tap'); });
      return div.innerHTML;
    }

    function room(id, again, made) {
      closeScene();
      var me = game = { place: id, phase: again ? 'act' : 'show', page: 0, job: '', did: {}, dress: Object.assign({}, (made || part(id, age)).stage.dress.start), made: made || null, now: null, past: [], log: [], known: [], offered: [], line: null, draft: '', busy: '', stuck: null, ahead: null, result: null, inside: false, problem: '' };
      frame('Other rooms', 'rooms', '');
      scene = T.play($('.story-stage'), id, {
        age: age, names: NAMES, fresh: made ? made.scene : null,
        onZoom: function (title) { me.inside = Boolean(title); },
        onDone: function (result) { me.result = result; show(); },
        onChat: function (chat) { me.chat = chat; if (chat) hush(); if (me.phase === 'act') show(); },
        onSteps: function (steps) { me.steps = steps; if (me.phase === 'act') show(); },
        onSay: function (words, mood, who, more) {
          var list = [{ who: who, mood: mood, words: [words] }].concat((more || []).map(function (l) { return { who: l[0], mood: l[2], words: [l[1]] }; }));
          if (me.phase === 'watch' || me.phase === 'call') return; me.aside = null; if (me.busy && !me.inside) return; // nothing to tap there
          if (me.phase === 'act') { hush(); me.line = list; show(); return; }
          if ($('[data-back]')) { $('.story-talk').outerHTML = talk(list); return; }
          hush();
          $('.story-side').innerHTML = talk(list) + '<button type="button" class="button button-yellow" data-back>Back to the room</button>';
          $('[data-back]').onclick = function () { scene.back(); show(); };
        }
      });
      if (again) scene.act(P(me).stage.act, P(me).stage.task); else if (!made || made.title) show(); // while a story is being written, create() shows it
    
    }

    // Some people are asked first, before the captain treats them
    function askFirst(me) {
      inTime(me);
      me.phase = 'story'; scene.close('case');
      if (me.made.own) { me.now = { list: [] }; enterStep(me, [me.made.words.start[1][0] + ':' + me.made.words.start[1][2] + '|' + me.made.words.start[1][1]], 'q1', 'thinking'); } else { me.now = { ask: '', options: [] }; onward(me); }
    }
    // The child is done with the activity. What they did there decides how the story starts.
    function begin(me) {
      me.key = me.result.key; if (me.made && me.made.keyed) { chosen(me.made, me.key); if (me.made.begun) { me.made.begun.data = Object.assign({}, me.made.begun.data, { decided: 'The child decided that the suitcase of ' + NAMES[me.key] + ' stays here today.', truth: me.made.truth, after: me.made.words.after[0].split('|')[1] }); writeRest(me); } } var p = P(me), line = p.words.after[Math.max(0, p.stage.keys.indexOf(me.result.key))];
      hush(); me.phase = 'story'; me.steps = me.chat = null; inTime(me);
      Object.keys(p.stage.given || {}).forEach(function (k) { if (String(me.result.note).split('Off:')[0].indexOf(k) >= 0) Object.assign(me.dress, p.stage.given[k]); }); // what somebody got in the activity stays on
      scene.close(p.stage.act);
      me.plan = ((p.words.begin || {})[me.result.key] || [p.words.first]).slice(); // who still needs help comes first
      enterStep(me, [line], me.plan[0], 'smile');
      var glad = {}, talks = line.split(':')[0];
      Object.keys(p.stage.given || {}).forEach(function (k) { if (String(me.result.note).split('Off:')[0].indexOf(k) >= 0) Object.keys(p.stage.given[k]).forEach(function (who) { if (who !== talks) glad[who] = { mood: 'smile' }; }); });
      scene.change({ people: glad });
      if (me.made && !me.made.own) { me.now.next = true; if (!me.ahead) ahead(me); show(); }
      root.scrollTo({ top: 0, behavior: 'instant' });
    }
    // One step: what somebody says, and then the next question
    // The other jobs that the child does with the hands come in the middle of the story
    function startJob(me, id) { hush(); me.aside = null; me.steps = me.chat = null; me.line = []; me.phase = 'act'; me.job = id; me.result = null; root.scrollTo({ top: 0, behavior: 'instant' }); scene.act('task', P(me).words.acts[id]); if (me.made) { me.handsOn = true; ahead(me); } }
    function endJob(me) { var id = me.job; hush(); me.steps = me.chat = null; me.did[id] = true; me.phase = 'story'; scene.close('task'); enterStep(me, [P(me).words.acts[id].after], id, 'smile'); root.scrollTo({ top: 0, behavior: 'instant' }); }
    function enterStep(me, lines, next, owl, tried) {
      if (next === 'again') { next = me.at; } else me.gone = [];
      me.at = next; if (tried) me.gone.push(tried.say);
      var p = P(me), list = spoken(lines), q = p.words.q[next], job = !me.did[next] && p.words.acts[next], all = {};
      if (!job) Object.assign(me.dress, p.stage.dress[next]);
      Object.assign(me.dress, (p.stage.soon || {})[next]); // this is there before the next job starts
      Object.keys(me.dress).forEach(function (who) { set(who, me.dress[who]); });
      function set(who, more) { all[who] = Object.assign({}, all[who], more); }
      // After a choice, the people who say nothing show how it went
      if (owl !== 'smile' || me.past.length) p.stage.people.forEach(function (who) { set(who, { mood: owl === 'smile' ? 'smile' : 'worried' }); });
      var feels = (p.stage.feels || {})[next] || {}; Object.keys(feels).forEach(function (who) { set(who, { mood: feels[who] }); }); // somebody who still needs help doesn't smile
      list.forEach(function (l) { if (l.who !== 'teacher') set(l.who, Object.assign({ mood: l.mood, arms: undefined, away: false }, me.dress[l.who])); else owl = l.mood; });
      all.teacher = { mood: owl };
      me.now = { next: next === 'ai' || (Boolean(me.made) && next === 'job'), list: list, job: job ? next : '', ask: q ? (me.gone.length && q.again) || q.ask : '', options: q ? mix(q.options.filter(function (x) { return me.gone.indexOf(x.say) < 0; })) : [], done: !q && !job && next !== 'ai' && !(me.made && next === 'job') };
      me.page = 0; me.problem = '';
      // The next question is about somebody else: first Next, and then that person speaks
      var lead = q && !job && !me.gone.length && (p.words.lead || {})[next], one = lead && spoken([lead])[0];
      if (one) { me.now.lead = one; me.now.view = (p.words.view || {})[next]; }
      if (me.now.done) finish(me, spoken([p.words.close]));
      scene.change(me.now.done && p.stage.last ? { people: all, things: p.stage.last } : { people: all }); // at the end the room can change too: the power is back
      show();
    }
    function finish(me, last) { var p = P(me); me.now.done = true; me.now.list = me.now.list.concat(last); me.now.back = lookBack(me.past, p.words.more); }
    function answer(c, typed) {
      var me = game; hush(); quiet(); me.past.push(c);
      me.log.push({ question: me.now.ask, choice: c.say, typed: Boolean(typed), ready: true, kind: c.tricky ? 'mistake' : 'helps', reply: spoken(c.then).map(function (l) { return (NAMES[l.who] || 'Captain Eva') + ' said: ' + l.words.join(' '); }).join(' ') });
      if (root.CareerSounds && /mistake|unkind/.test(c.tricky ? 'mistake' : '')) root.CareerSounds.play('oops'); // this answer didn't help
      var next = c.next;
      if (next === 'next') { Object.assign(me.dress, (P(me).stage.gets || {})[me.plan.shift()]); next = me.plan[0]; } // this problem is solved, and what they got stays on
      if (c.show && scene.show) scene.show(c.show);
      enterStep(me, c.then, next, c.tricky ? (c.hurt >= 5 ? 'worried' : 'thinking') : 'smile', next === 'again' ? c : null);
      if (next === 'ai' && waitsForJob(me) && (o.noAI || !c.tricky)) { toJob(me, me.now.list[0]); return; }
      if (next === 'ai') ahead(me);
      root.scrollTo({ top: 0, behavior: 'instant' });
    }
    // The child can stop earlier and still hear how it went. After a choice that hurt somebody, they can put it right first.
    function mayStop(me) { if (me.now && me.now.free) return !/^(unkind|mistake)$/.test(me.now.kind); return me.past.length && Boolean(me.past[me.past.length - 1].well); }
    function endNow() { var me = game; hush(); quiet(); if (me.now.free || me.made) { endHere(me); return; } me.now.list = []; me.page = 0; finish(me, [{ who: 'teacher', mood: 'smile', words: ['Let’s look at what you did.'] }]); show(); }

    function tools(html) { return '<div class="story-tools">' + html + '</div>'; }
    var mouse = '';
    function moved(e) { var now = e.clientX + ',' + e.clientY, side = $('.story-side'); if (mouse && now !== mouse && side) side.classList.add('can-hover'); mouse = now; }
    box.addEventListener('mousemove', moved);
    // The second click of a double click must not press the next button too
    function twice(e) { if (e.detail > 1 && e.target.closest('.story-side button')) { e.preventDefault(); e.stopPropagation(); } }
    box.addEventListener('click', twice, true);
    // The child helps somebody in the picture. Until that is done, this side is only about that, and then the story goes on
    function owlSays(e) {
      var me = game; if (!me || me.busy || me.chat || me.phase === 'call') return;
      hush(); me.aside = e.detail; if (me.phase === 'act' && me.aside.step === 'thanks') me.aside.text = 'You found all three things! Finish your job first. Then tap ' + me.aside.who + ' for a sticker.'; show(); // nobody else can be tapped during a job
    }
    function aside(me, side) {
      var a = me.aside, list = [{ who: 'teacher', mood: a.mood, words: [a.text] }], over = a.step === 'over', look = a.step === 'look';
      a.steps.capsule = true;
      side.innerHTML = talk(list) + (look ? '<div class="story-job pilot-job"><b>Your job</b><h1>' + safe(a.job) + '</h1>' + capsule(a.steps) + '</div>' : '') + (over ? '<button type="button" class="button button-yellow" data-story>Back to the story</button>' : '') +
        tools((root.speechSynthesis ? READ : '') + (over ? '' : '<button type="button" class="button button-white button-small" data-story>Back to the story</button>'));
      $('[data-story]').onclick = function () { hush(); me.aside = null; var shut = $('.story-stage [data-fun=close]'); if (shut) shut.dispatchEvent(new MouseEvent('click', { bubbles: true })); show(); };
      if ($('[data-read]')) $('[data-read]').onclick = function () { say(read(list).concat(look ? a.job : [])); };
    }
    box.addEventListener('owl-says', owlSays);
    function show() {
      var me = game, side = $('.story-side'); if (!me || !side) return;
      side.classList.remove('can-hover');
      if (me.busy) { busy(me, side); return; }
      if (me.stuck) { stuck(me, side); return; }
      if (me.phase === 'call') return; // the phone has its own pages
      if (me.aside) { aside(me, side); return; }
      if (me.phase === 'act') { activity(me, side); return; }
      if (me.phase === 'show') { intro(me, side); return; }
      if (me.inside) return;
      var s = me.now;
      if (s.done) { ending(me, side); return; }
      if (s.lead) { nextPage(me, side, s.list, function () { if (s.view) watch(me); else lead(me); }); return; }
      if (s.next && me.writing && me.whole !== null) { onward(me); return; } // the question comes right with this line
      if (s.next) { nextPage(me, side, s.list, function () { onward(me); }); return; }
      if (s.job) {
        side.innerHTML = talk(s.list) + '<button type="button" class="button button-yellow" data-job>' + safe(P(me).words.acts[s.job].title) + '</button>' + tools((root.speechSynthesis ? READ : '') + (mayStop(me) ? '<button type="button" class="button button-white button-small" data-end>End story</button>' : ''));
        $('[data-job]').onclick = function () { startJob(me, s.job); };
        if ($('[data-end]')) $('[data-end]').onclick = endNow;
        if ($('[data-read]')) $('[data-read]').onclick = function () { say(read(s.list)); };
        return;
      }
      side.innerHTML = talk(s.list) + '<h1>' + safe(s.ask) + '</h1>' +
        '<div class="story-choices">' + s.options.map(function (c, i) { return '<button type="button" class="story-choice" data-choice="' + i + '">' + safe(c.say) + '</button>'; }).join('') + '</div>' +
        ideaForm(me) +
        tools((root.speechSynthesis ? READ : '') + (mayStop(me) ? '<button type="button" class="button button-white button-small" data-end>End story</button>' : ''));
      box.querySelectorAll('[data-choice]').forEach(function (b) { b.onclick = function () { var c = s.options[+b.getAttribute('data-choice')]; if (c.sure && scene.phone) areYouSure(me, c); else if (c.then) answer(c); else idea(me, c.say, false); }; });
      ideaWorks(me, function (text) { idea(me, text, true); });
      if ($('[data-end]')) $('[data-end]').onclick = endNow;
      if ($('[data-read]')) $('[data-read]').onclick = function () { say(read(s.list).concat(s.ask, s.options.map(function (c) { return c.say; }))); };
    }

    // SOME CHOICES ARE A PHONE CALL. First the owl asks if the child is sure, then the phone opens, and they talk
    function goBack(me) { me.phase = 'story'; show(); }
    function areYouSure(me, c) {
      var side = $('.story-side'), list = spoken(['teacher:thinking|' + c.sure[0] + ' Are you sure?']); hush(); me.phase = 'call'; root.scrollTo({ top: 0, behavior: 'instant' });
      side.innerHTML = talk(list) + '<div class="story-sure"><button type="button" class="button button-yellow" data-yes>' + safe(c.sure[1]) + '</button><button type="button" class="button button-white" data-no>Go back</button></div>' + tools(root.speechSynthesis ? READ : '');
      $('[data-no]').onclick = function () { hush(); goBack(me); };
      $('[data-yes]').onclick = function () { hush(); if (c.go) goThere(me, c); else ring(me, c); };
      if ($('[data-read]')) $('[data-read]').onclick = function () { say(read(list)); };
    }
    // first the captain goes there, and then calls somebody who can help
    function goThere(me, c) {
      scene.show(c.go[0]); var one = spoken([c.go[1]]), now = {}; now[one[0].who] = { mood: one[0].mood }; scene.change({ people: now });
      nextPage(me, $('.story-side'), one, function () { nextPage(me, $('.story-side'), spoken([c.go[2]]), function () { ring(me, c); }); $('[data-on]').textContent = c.go[3]; });
    }
    function sound(n) { if (root.CareerSounds) root.CareerSounds.play(n); }
    function ring(me, c) {
      var side = $('.story-side'); root.scrollTo({ top: 0, behavior: 'instant' }); scene.phone(c.call, 'ring', 'smile'); sound('ring');
      side.innerHTML = talk(spoken(['teacher:smile|Ring, ring… You’re calling ' + c.call.name + '.']));
      setTimeout(function () { if (game !== me || me.phase !== 'call' || !side.isConnected) return; sound('pickup'); onPhone(me, c, 0, ''); }, 1900);
    }
    function onPhone(me, c, at, mine) {
      var t = c.call.talk[at], side = $('.story-side'), ask = 'What do you say?'; scene.phone(c.call, 'talk', t[0]);
      side.innerHTML = (mine ? '<p class="story-mine"><b>You said</b>' + safe(mine) + '</p>' : '') + talk([{ who: c.call.who, mood: t[0], words: [t[1]] }]) + '<h1>' + ask + '</h1><div class="story-choices">' + t[2].map(function (p, i) { return '<button type="button" class="story-choice" data-tell="' + i + '">' + safe(p[0]) + '</button>'; }).join('') + '</div>' + tools(root.speechSynthesis ? READ : '');
      box.querySelectorAll('[data-tell]').forEach(function (b) { b.onclick = function () {
        var p = t[2][+b.getAttribute('data-tell')]; hush(); if (p[1] >= 0) { onPhone(me, c, p[1], p[0]); return; }
        sound('hangup'); scene.phone(null); me.phase = 'story'; answer(c);
      }; });
      if ($('[data-read]')) $('[data-read]').onclick = function () { say([t[1], ask].concat(t[2].map(function (p) { return p[0]; }))); };
    }

    // Only somebody talking, and a Next button
    function nextPage(me, side, list, run) {
      side.innerHTML = talk(list) + '<button type="button" class="button button-yellow" data-on>Next</button>' + tools((root.speechSynthesis ? READ : '') + (mayStop(me) && me.phase === 'story' ? '<button type="button" class="button button-white button-small" data-end>End story</button>' : ''));
      $('[data-on]').onclick = function () { hush(); root.scrollTo({ top: 0, behavior: 'instant' }); run(); };
      if ($('[data-end]')) $('[data-end]').onclick = endNow;
      if ($('[data-read]')) $('[data-read]').onclick = function () { say(read(list)); };
    }
    // A look outside, and then back to the same room
    function watch(me) {
      var v = me.now.view; me.now.view = null; me.phase = 'watch';
      scene.act('task', { type: v[0] });
      nextPage(me, $('.story-side'), spoken([v[1]]), function () { me.phase = 'story'; scene.close('task'); lead(me); });
    }
    // The person that the next question is about
    function lead(me) {
      var s = me.now, l = s.lead, now = {}; s.lead = null; s.list = [l];
      if (l.who !== 'teacher') now[l.who] = Object.assign({ mood: l.mood }, me.dress[l.who]);
      now.teacher = { mood: l.who === 'teacher' ? l.mood : 'thinking' };
      scene.change({ people: now }); show();
    }

    var READ = '<button type="button" class="button button-white button-small" data-read>' + icon('sound') + 'Read to me</button>';
    // Before the story: everybody says what they want, one part at a time
    function intro(me, side) {
      writeRest(me);
      if (me.made && me.made.askFirst && !me.made.own && !me.ahead) ahead(me); // the first question is written while the child is reading
      var p = P(me), plan = p.stage, at = me.shown || 0, line = p.words.start[at], beat = plan.beats[at], last = at === plan.beats.length - 1, list = [{ who: line[0], mood: beat.mood || 'smile', words: [line[1]] }];
      function go(n) {
        hush(); me.shown = n; root.scrollTo({ top: 0, behavior: 'instant' });
        if (n < plan.beats.length) { show(); return; }
        if (me.made && me.made.askFirst) { askFirst(me); return; }
        me.phase = 'act'; me.result = null; scene.act(plan.act, plan.task);
        if (me.made && !me.made.own && !me.made.keyed && !me.ahead) ahead(me); // the first question is written while the child is working
      }
      side.innerHTML = talk(list) + (at ? '<button type="button" class="button button-yellow" data-next>' + (last ? 'I get it' : 'Next') + '</button>' : '') +
        tools((root.speechSynthesis ? READ : '') + (at ? '<button type="button" class="button button-white button-small" data-before>Back</button>' : ''));
      if (at) { $('[data-next]').onclick = function () { go(at + 1); }; $('[data-before]').onclick = function () { go(at - 1); }; }
      if (me.lit !== at) {
        me.lit = at;
        var people = {}, start = plan.beats[0].people;
        Object.keys(start).forEach(function (who) { people[who] = Object.assign({ mood: start[who], arms: undefined, wear: undefined, away: false }, me.dress[who]); });
        if (at && people[line[0]]) { people[line[0]].mood = beat.mood; if (beat.arms) people[line[0]].arms = beat.arms; }
        people.teacher = { mood: line[0] === 'teacher' ? beat.mood || 'smile' : 'thinking' };
        scene.explain({ people: people, view: 'room', light: beat.light ? [/^(chart|teddy|board|case)$/.test(beat.light) ? beat.light : 'person-' + beat.light] : [], tap: at ? '' : line[1] }, function () { go(1); });
      }
      if ($('[data-read]')) $('[data-read]').onclick = function () { say(read(list)); };
    }

    // Shows what is done and what is still missing. A new check pops in once, also when the words next to it change at the same time
    var checks = { at: {}, name: '' };
    function capsule(list) {
      var n = list.filter(function (s) { return s.done; }).length, all = n === list.length, now = Date.now(), name = list.map(function (s) { return s.text; }).join('|'), next = list.capsule && !list.order ? -1 : n;
      if (checks.name !== name) checks = { at: {}, name: name };
      return '<div class="story-steps-top"><span>Done so far</span><b>' + n + ' of ' + list.length + '</b></div><ol class="story-steps' + (list.capsule ? ' story-capsule' : '') + (all ? ' is-all' : '') + '">' + list.map(function (s, i) {
        if (!s.done) delete checks.at[i]; else if (!checks.at[i]) checks.at[i] = now;
        var age = s.done ? now - checks.at[i] : 0, fresh = s.done && age < 700;
        return '<li class="' + (s.done ? 'is-done' : s.part ? 'is-half' : i === next ? 'is-now' : '') + (fresh ? ' is-new" style="--t:-' + age + 'ms' : '') + '"><i aria-hidden="true">' + (s.done ? '<svg viewBox="0 0 24 24"><path d="M5.500 12.500L10 17L18.500 7.500"/></svg>' : list.capsule && !list.order ? '' : i + 1) + '</i><span>' + safe(s.text) + (s.done ? '<span class="sr-only"> (done)</span>' : '') + '</span></li>';
      }).join('') + '</ol>';
    }
    // The activity: the picture is live, and the job stays next to it until the child is done
    function activity(me, side) {
      var line = me.line || [], words = P(me).words, job = me.job ? words.acts[me.job].job : words.job;
      if (me.chat) { // a talk on the radio: what they say, and what the child can say
        var chat = me.chat;
        side.innerHTML = (chat.mine ? '<p class="story-mine"><b>You said</b>' + safe(chat.mine) + '</p>' : '') + (chat.says ? talk([{ who: chat.who, mood: chat.mood || 'smile', words: [chat.says] }]) : '') + (chat.options ? '<h1>' + safe(chat.ask) + '</h1><div class="story-choices">' + chat.options.map(function (t, i) { return '<button type="button" class="story-choice" data-chat="' + i + '">' + safe(t) + '</button>'; }).join('') + '</div>' : '') + (me.steps && me.steps.capsule ? '<div class="story-todo">' + capsule(me.steps) + '</div>' : '') + tools(root.speechSynthesis ? READ : '');
        box.querySelectorAll('[data-chat]').forEach(function (b) { b.onclick = function () { hush(); chat.pick(+b.getAttribute('data-chat')); }; });
        if ($('[data-read]')) $('[data-read]').onclick = function () { say((chat.says ? [chat.says] : []).concat(chat.options ? [chat.ask].concat(chat.options) : [])); };
        return;
      }
      side.innerHTML = talk(line) + '<div class="story-job pilot-job"><b>Your job</b><h1>' + job + '</h1>' + (me.steps ? capsule(me.steps) : '') + '</div><button type="button" class="button button-yellow" data-done="' + (me.result ? me.result.sad ? 'sad' : safe(me.result.key) : '') + '"' + (me.result ? '' : ' aria-disabled="true"') + '>I’m done</button>' +
        tools((root.speechSynthesis ? READ : '') + (me.job ? '' : '<button type="button" class="button button-white button-small" data-again>Show me again</button>'));
      $('[data-done]').onclick = function () { if (me.result) { if (me.job) endJob(me); else begin(me); } else scene.help(); }; // too early: say what is missing
      if ($('[data-again]')) $('[data-again]').onclick = function () { hush(); me.phase = 'show'; me.shown = 0; me.lit = -1; root.scrollTo({ top: 0, behavior: 'instant' }); show(); };
      if ($('[data-read]')) $('[data-read]').onclick = function () { say(read(line).concat(job)); };
    }

    // The main skill and the two mini skills that this room practices
    function skillsShown(me) { var k = skillSet(me.place, age); return '<p class="story-skill">' + safe(k.main[0]) + ': ' + LEVELS[level(me)] + '</p>' + (me.now.over ? '' : '<div class="story-minis"><b>You also practiced</b>' + k.mini.map(function (m) { return '<span>' + safe(m[0]) + '</span>'; }).join('') + '</div>'); }

    // ---------------------------------------------------------------
    // NEW STORIES AND OWN IDEAS
    // ---------------------------------------------------------------
    function P(me) { return me.made || part(me.place, age); }
    // What Gemini has to know about this story. For a ready story it comes from our own words.
    function info(me) {
      if (me.made) return Object.assign({}, me.made, { waits: me.made.askFirst && !me.handsOn });
      var p = part(me.place, age), main = [p.words.first], done = Object.keys(me.did).map(function (id) { return p.words.acts[id].job; });
      Object.keys(p.words.q).forEach(function (k) { p.words.q[k].options.forEach(function (c) { if (c.well && p.words.q[c.next] && main.indexOf(c.next) < 0) main.push(c.next); }); });
      var real = TRUE[me.place][age]; return { ready: true, cast: real.cast || p.stage.people, words: { start: p.words.start, after: [], job: p.words.job }, facts: real.facts, did: [typeof real.did === 'string' ? real.did : real.did[me.key]].concat(done).join(' '),
        truth: 'These are the questions of this story, in order: ' + main.map(function (k) { return p.words.q[k].ask; }).join(' '), goals: ['Find out what is really going on.', 'Decide what is safe and fair.', 'Tell the people whom it touches what happens next.'] };
    }
    function tale(me) { return { age: age, place: me.place, info: info(me), log: me.log, known: me.known, now: me.now || { ask: '' }, offers: me.now && !me.now.free ? me.now.options : [], offered: me.offered }; }
    // The whole story is written while the child looks at the start and does the work with the hands
    function writeRest(me) { if (me.writing || !me.made || !me.made.begun || o.noAI || me.made.keyed && !me.key) return; var mine = me.writing = BASE.writeWhole(me.made.begun).then(function (w) { if (me.writing === mine) me.whole = w; return w; }); }
    // Our own start has a first question already. The written story takes its place only when it is there in time.
    function inTime(me) { if (!me.made || !me.made.own || !me.writing) return; if (me.whole !== null) me.made.own = ''; }
    function firstLine(me) { // the question follows right after this line
      var p = me.made.words, l = me.made.askFirst && !me.did.job ? [p.start[1][0] + ':' + p.start[1][2] + '|' + p.start[1][1]] : me.made.askFirst ? [p.acts.job.after] : [p.after[Math.max(0, me.made.stage.keys.indexOf((me.result || {}).key))]], one = spoken(l)[0];
      return { who: one.who, mood: one.mood, line: one.words.join(' ') };
    }
    function getStep(me, answer, last) {
      if (me.writing && me.whole === undefined) return me.writing.then(function () { return getStep(me, answer, last); });
      var w = me.whole, told = w && BASE.wholeStep(w, answer, last ? { full: me.log.filter(function (l) { return !l.off; }).length >= MOST_TURNS - 1 + (me.whole ? 3 : 0) } : null, answer ? null : firstLine(me));
      if (told) return Promise.resolve({ step: checkStep(told, tale(me), answer, last), why: '' });
      if (answer && answer.typed && BASE.ownCheck(answer.text)) return Promise.resolve({ step: checkStep({ answer: BASE.ownCheck(answer.text) }, tale(me), answer, false) }); // our own check, Gemini is not asked
      var g = tale(me), prompt; if (w && answer && w.q[w.at] && answer.typed) g.offers = w.q[w.at].list.filter(function (c) { return me.now.options.some(function (x) { return x.say === c.say; }); }).map(function (c) { return { say: c.say }; }); prompt = storyPrompt(g, answer, last) + (w && answer ? BASE.wholeHint(w, last, answer.typed ? answer.text : '') : '');
      function one(again, why, first) {
        return ask(prompt + (why ? '\n\nYOUR FIRST TRY WAS NOT GOOD ENOUGH: ' + why : ''), answer && answer.typed ? answer.text : '').then(function (r) {
          var step = r.ok ? checkStep(w && answer && (last || !(+(r.data || {}).same >= 1)) ? BASE.wholeTyped(w, r.data, last, answer.typed && BASE.newWords(answer.text, g), answer.typed ? answer.text : '') : r.data, g, answer, last) : null, weak = '';
          if (r.ok && !step && again) return one(false, 'Fields were missing, or somebody was named who is not in the story. Fill in every field.');
          if (step && again && !w) weak = dull(step, g);
          if (step && again && step.kind === 'unkind' && step.who === 'teacher') weak = 'After something unkind, the person it touches speaks, not Captain Eva.';
          if (weak) return one(false, weak, step);
          return { step: step || first || null, why: r.ok ? '' : String(r.error || '') };
        });
      }
      return one(true);
    }
    // While we wait: Captain Eva thinks, and three dots move
    function busy(me, side) { side.innerHTML = talk([{ who: 'teacher', mood: 'thinking', words: [me.busy] }]) + '<div class="story-dots" role="status" aria-label="Thinking"><i></i><i></i><i></i></div>'; }
    function lost(me, why, again, draft) {
      me.busy = '';
      if (/idea or photo|everyday idea/i.test(why)) { me.draft = draft || ''; me.problem = 'I can’t use those words in our story. Can you say it in another way?'; show(); return; }
      me.stuck = { words: o.noAI || (/safety helper|log in/i.test(why) ? why : 'I got stuck, not you. Do you want to try again?'), again: o.noAI ? null : again }; show();
    }
    function stuck(me, side) {
      side.innerHTML = talk([{ who: 'teacher', mood: 'worried', words: [me.stuck.words] }]) + (me.stuck.again ? '<button type="button" class="button button-yellow" data-try>Try again</button>' : '') + '<button type="button" class="button button-white" data-finish>Finish the story</button>';
      if ($('[data-try]')) $('[data-try]').onclick = function () { var again = me.stuck.again; me.stuck = null; again(); };
      $('[data-finish]').onclick = function () { me.stuck = null; endHere(me); };
    }
    // An idea of the child, or a choice that Gemini wrote
    function idea(me, text, typed, end) {
      hush(); quiet(); me.busy = 'Let’s see what happens.'; me.problem = ''; me.draft = ''; show(); root.scrollTo({ top: 0, behavior: 'instant' });
      var full = me.log.filter(function (l) { return !l.off; }).length >= MOST_TURNS - 1 + (me.whole ? 3 : 0), last = full || Boolean(end) || (Boolean(me.now.solved) && !(typed && me.whole));
      getStep(me, { text: text, typed: typed }, last).then(function (r) {
        if (!alive || game !== me) return;
        var s = r.step; if (!s) { lost(me, r.why, function () { idea(me, text, typed); }, text); return; }
        if (typed && !last && me.whole && me.whole.finish) { me.whole.finish = false; idea(me, text, typed, true); return; }
        me.busy = '';
        if (s.same && s.same.then) { answer(s.same, true); return; } // the same as one of the ready answers: the ready story goes on
        if (s.same) { idea(me, s.same.say, false); return; }
        if (s.still) { // nothing changes, and the same question stays
          me.log.push({ question: me.now.ask, choice: { real: '(something about their own life)', help: '(something about their own life)', unsafe: '(something unsafe)', private: '(something private)' }[s.kind] || text, typed: true, off: true, kind: s.kind });
          if (s.kind === 'unsafe' && tooMean(me)) { takeOver(me, null); return; }
          me.now.list = [{ who: 'teacher', mood: s.mood, words: [s.says] }]; me.now.lead = null; scene.change({ people: { teacher: { mood: s.mood } } }); show(); return;
        }
        // The last answer hurt somebody: the story does not end like that. The child can put it right first.
        if (last && !full && /^(mistake|unkind)$/.test(s.kind)) { me.now.solved = false; idea(me, text, typed); return; }
        me.log.push({ question: me.now.ask, choice: text, typed: typed, kind: s.kind, reply: (NAMES[s.who] || 'Captain Eva') + ' said: ' + s.says });
        if (root.CareerSounds && /mistake|unkind/.test(s.kind)) root.CareerSounds.play('oops'); // this answer didn't help
        if (tooMean(me)) { takeOver(me, s); return; }
        if (waitsForJob(me) && (s.kind !== 'mistake' && s.kind !== 'unkind' || me.log.filter(function (l) { return !l.off; }).length > 3)) { if (s.fact) me.known.push(s.fact); toJob(me, { who: s.who, mood: s.mood, words: [s.says] }); return; }
        if (last) finishAI(me, s); else goOn(me, s);
      });
    }
    // Now the captain knows enough: the treatment comes, with the hands
    function waitsForJob(me) { return Boolean(me.made && me.made.askFirst && !me.did.job); }
    function toJob(me, line) {
      var job = me.made.words.acts.job, all = { teacher: { mood: 'smile' } }; me.page = 0; me.problem = ''; me.draft = '';
      me.now = { list: (line.who === 'teacher' ? [] : [line]).concat({ who: 'teacher', mood: 'smile', words: [job.owl] }), job: 'job', ask: '', options: [], done: false };
      if (line.who !== 'teacher') all[line.who] = Object.assign({ mood: line.mood }, me.dress[line.who]);
      scene.change({ people: all }); show();
    }
    // Three times in a row unkind or dangerous to somebody: then Captain Eva looks after the person, and the story ends.
    // An honest mistake does not count, and a silly answer that has nothing to do with the story does not count either.
    function tooMean(me) {
      var last = me.log.filter(function (l) { return !/^(off|real|private|help|unsure)$/.test(l.kind || ''); }).slice(-3);
      return last.length === 3 && last.every(function (l) { return /^(unkind|unsafe)$/.test(l.kind); });
    }
    function takeOver(me, s) {
      var who = s && s.who !== 'teacher' ? s.who : info(me).cast[0], name = NAMES[who], good = me.log.some(function (l) { return l.kind === 'helps'; });
      if (s) faces(me, s); else scene.change({ people: { teacher: { mood: 'worried' } } });
      me.page = 0; me.problem = '';
      me.now = { free: true, done: true, over: true, level: 'not yet', list: (s && s.who !== 'teacher' ? [{ who: s.who, mood: s.mood, words: [s.says] }] : []).concat({ who: 'teacher', mood: 'worried', words: ['I’ll take care of ' + name + ' now. People need a captain who is kind.'] }),
        back: { well: good ? 'You did help someone in this story. So you know how to do it.' : '', tricky: 'You were unkind three times in a row. ' + name + ' didn’t want to talk with you anymore.', tip: 'Say sorry, and ask what that person needs. You can always play it again.' } };
      show(); root.scrollTo({ top: 0, behavior: 'instant' });
    }
    // The next step of a story that Gemini writes
    function goOn(me, s) {
      if (s.fact) me.known.push(s.fact);
      me.offered = me.offered.concat(s.choices); me.page = 0; me.problem = ''; me.draft = '';
      me.now = { free: true, who: s.who, solved: s.solved, kind: s.kind, list: [{ who: s.who, mood: s.mood, words: [s.says] }], ask: s.ask, stands: s.stands, options: mix(s.choices.map(function (c) { return { say: c }; })), done: false };
      faces(me, s); show();
    }
    function faces(me, s) {
      var all = {}; Object.keys(s.faces).forEach(function (id) { all[id] = Object.assign({ mood: s.faces[id] }, me.dress[id]); });
      if (s.who === 'teacher') all.teacher = { mood: s.mood }; else { all[s.who] = Object.assign({ mood: s.mood }, me.dress[s.who]); all.teacher = { mood: s.kind === 'unkind' || s.kind === 'mistake' ? 'worried' : 'smile' }; }
      scene.change({ people: all });
    }
    function finishAI(me, s) {
      me.page = 0; me.now = { free: true, done: true, list: [{ who: s.who, mood: s.mood, words: [s.says] }].concat(s.who !== 'teacher' && (/^(mistake|unkind)$/.test(s.kind) || /\?/.test(s.says)) ? { who: 'teacher', mood: 'smile', words: ['I’ll help ' + NAMES[s.who] + ' with the rest now. Everyone gets there safely.'] } : []), back: { well: s.good, tricky: s.missed, tip: s.next }, level: s.level };
      faces(me, s); show();
    }
    // Somebody has just said something. Gemini writes the next question while the child reads it.
    function ahead(me) { if (me.writing && me.whole !== null && me.phase !== 'story') return; me.ahead = getStep(me, null, false); }
    function onward(me) {
      hush(); me.busy = 'Let’s see what happens.'; show(); root.scrollTo({ top: 0, behavior: 'instant' });
      if (!me.ahead) ahead(me);
      me.ahead.then(function (r) {
        if (!alive || game !== me) return; me.ahead = null;
        if (!r.step) { lost(me, r.why, function () { onward(me); }); return; }
        me.busy = ''; me.known.push((NAMES[r.step.who] || 'Captain Eva') + ' said: ' + r.step.says); goOn(me, r.step);
      });
    }
    // The ending. Gemini looks back at what the child did. If that does not work, our own words are used.
    function endHere(me) {
      function ours() { me.busy = ''; me.now = { list: [], options: [] }; me.page = 0; finish(me, [{ who: 'teacher', mood: 'smile', words: ['Let’s look at what you did.'] }]); show(); }
      hush(); quiet();
      if (o.noAI || !me.log.some(function (l) { return !l.off && (l.typed || !l.ready); })) { ours(); return; }
      me.busy = 'Let’s look at what you did.'; show();
      getStep(me, null, true).then(function (r) { if (!alive || game !== me) return; me.busy = ''; if (r.step) finishAI(me, r.step); else ours(); });
    }

    // A new story: Gemini gets the skills of this room and age, and writes a story for them.
    var lastRoom = '';
    function anyRoom() { var ids = T.places.filter(function (p) { return p.bubble && p.id !== lastRoom; }).map(function (p) { return p.id; }); return lastRoom = pickOne(ids); }
    function create(id) {
      var plot = newPlot(id), late = false, begun = toPart({ title: '', says: ['thinking', ''], truth: '', after: ['smile', ''] }, id, age, plot);
      room(id, false, begun); var me = game;
      function write() {
        me.busy = 'I’m thinking of a new story for you.'; me.stuck = null; show();
        if (o.noAI) { play(ownStart(id, age)); return; }
        var spare = null; // the first start could be played: it is used when a better one takes too long
        function one(again, why) {
          return ask(startPrompt(id, age, plot) + (why ? '\n\nYOUR FIRST TRY WAS NOT GOOD ENOUGH: ' + why + ' Write all fields again.' : ''), '').then(function (r) {
            var s = r.ok ? checkStart(r.data, id, age, plot) : null; if (s && again) spare = { start: s, data: r.data, why: '' };
            if ((!s || leaks(r.data, plot) || BASE.told(r.data, plot.cast)) && again && !late && !/log in/i.test(r.error || '')) return one(false, !r.ok ? '' : s ? leaks(r.data, plot) || 'The start names the reason already, or the reason is only the issue in other words, or the first goal is the work with the hands again, or "left" is about something new. What the work with the hands shows is known after it. The reason and all three goals are about what a person here did, needs or believes.' : r.data && amiss(r.data, plot) || 'A field was missing, too long, or named somebody who is not in the story.').then(function (second) { return second.start || !s ? second : { start: s, data: r.data, why: '' }; });
            return { start: s, data: r.data, why: String(r.error || '') };
          });
        }
        Promise.race([one(true), new Promise(function (done) { setTimeout(function () { late = true; done(spare || { why: '' }); }, MAKE_MS); })]).then(function (r) {
          if (!alive || game !== me) return;
          if (/log in/i.test(r.why)) { me.busy = ''; me.stuck = { words: r.why, again: write }; show(); return; }
          if (r.start) { remember(r.start.title, plot.can); var made = toPart(r.start, id, age, plot); made.begun = { prompt: startPrompt(id, age, plot), data: Object.assign({}, r.data, { did: made.did }), age: age, cast: made.cast, waits: Boolean(made.askFirst) }; play(made); } else play(ownStart(id, age));
        });
      }
      function play(made) {
        if (!me.inside) { room(id, false, made); return; }
        me.busy = ''; hush(); // the child is busy with a toy: they come back when they want to
        $('.story-side').innerHTML = talk([{ who: 'teacher', mood: 'happy', words: ['Your new story is ready! Come when you are done.'] }]) + '<button type="button" class="button button-yellow" data-back>Start the story</button>';
        $('[data-back]').onclick = function () { room(id, false, made); };
      }
      write();
    }

    // The microphone, the same as in the Teacher job
    function quiet() { var e = ear; ear = null; if (e) e.abort(); }
    function ideaForm(me) {
      return '<form class="story-idea"><input aria-label="Your own idea" placeholder="' + (Listener ? 'Your own idea' : 'Type your own idea') + '" maxlength="' + MOST_LETTERS + '" autocomplete="off" value="' + safe(me.draft) + '">' + (Listener ? '<button type="button" class="button button-white story-mic" data-mic aria-label="Say your idea">' + icon('mic') + '</button>' : '') + '<button class="button button-yellow">Go</button></form>' +
        (me.problem ? '<p class="story-problem" role="alert">' + safe(me.problem) + '</p>' : '');
    }
    function ideaWorks(me, use) {
      if ($('[data-mic]')) $('[data-mic]').onclick = function () { listen(me); };
      $('.story-idea').onsubmit = function (e) {
        e.preventDefault(); quiet();
        var text = $('.story-idea input').value.trim().slice(0, MOST_LETTERS); if (!text) return;
        var bad = typeof root.checkInputText === 'function' ? root.checkInputText(text) : '';
        if (bad) { me.draft = text; me.problem = bad; show(); return; }
        use(text);
      };
    }
    function listen(me) {
      if (ear) { ear.stop(); return; }
      hush();
      var mine = ear = new Listener(), button = $('[data-mic]'), typed = $('.story-idea input'), note = '';
      ear.lang = 'en-US'; ear.interimResults = false; ear.maxAlternatives = 1;
      ear.onresult = function (e) { var words = e.results && e.results[0] && e.results[0][0] ? e.results[0][0].transcript : ''; if (words && ear === mine) me.draft = words.trim().slice(0, MOST_LETTERS); };
      ear.onerror = function (e) { note = e.error === 'not-allowed' || e.error === 'service-not-allowed' ? 'The microphone is off. You can type instead.' : e.error === 'aborted' ? '' : 'I didn’t hear you. Try again, or type it.'; };
      ear.onend = function () { if (ear !== mine) return; ear = null; if (!alive || game !== me || me.busy) return; me.problem = note; show(); var again = $('.story-idea input'); if (again) again.focus({ preventScroll: true }); };
      me.draft = typed.value; me.problem = '';
      button.classList.add('is-on'); button.setAttribute('aria-label', 'Stop listening'); typed.value = ''; typed.placeholder = 'Listening';
      try { ear.start(); } catch (error) { ear = null; me.problem = 'I couldn’t listen. You can type instead.'; show(); }
    }
    function save(me) {
      if (me.saved) return;
      me.saved = 'busy'; me.problem = ''; show();
      var p = P(me), b = me.now.back, title = me.made ? 'New story: ' + p.title : T.bubble(me.place, age);
      Promise.resolve(o.save({ title: title, choices: me.log.map(function (l, i) { return { sceneNumber: i + 1, question: l.question, choiceTitle: l.typed ? 'My own idea' : l.choice }; }), outcome: skillSet(me.place, age).main[0] + ': ' + LEVELS[level(me)] + '. ' + (b.well || b.tricky) + ' Next time: ' + b.tip }))
        .catch(function () { return { ok: false }; })
        .then(function (r) {
          me.saved = r && r.ok ? 'yes' : ''; me.problem = r && r.ok ? '' : (r && r.error) || 'I couldn’t save it. Please try again.';
          if (alive && game === me) show();
        });
    }
    function level(me) { return me.now.level || (me.now.back.tricky ? 'partly' : 'yes'); }


    // The ending: one short thing at a time
    function ending(me, side) {
      var s = me.now, b = s.back, pages = [[]];
      if (b.well) pages.push(['What went well', b.well, 'happy']);
      if (b.tricky) pages.push(['What was tricky', b.tricky, 'thinking']);
      pages.push(['Try this next time', b.tip, 'proud']);
      me.page = Math.min(me.page, pages.length - 1);
      var at = pages[me.page], end = me.page === pages.length - 1;
      side.innerHTML = (!me.page ? talk(s.list) : '<div class="story-page">' + whole(at[2]) + '<h1>' + at[0] + '</h1><p>' + safe(at[1]) + '</p>' + (end ? skillsShown(me) : '') + '</div>') +
        '<div class="story-pages" aria-label="Page ' + (me.page + 1) + ' of ' + pages.length + '" role="img">' + pages.map(function (x, i) { return '<i' + (i === me.page ? ' class="on"' : '') + '></i>'; }).join('') + '</div>' +
        (me.problem ? '<p class="story-problem" role="alert">' + safe(me.problem) + '</p>' : '') +
        '<div class="story-end">' + (end ?
          '<button type="button" class="button button-yellow" data-save' + (me.saved ? ' disabled' : '') + '>' + (me.saved === 'busy' ? 'Saving' : me.saved ? 'Saved' : 'Save my story') + '</button>' +
          '<button type="button" class="button button-white" data-again>' + (me.made ? 'Another new story' : 'Play again') + '</button>' :
          '<button type="button" class="button button-yellow" data-turn="1">Next</button>' + (me.page ? '<button type="button" class="button button-white" data-turn="-1">Back</button>' : '')) + '</div>' + tools(root.speechSynthesis ? READ : '');
      if ($('[data-read]')) $('[data-read]').onclick = function () { say(me.page ? [at[0], at[1]] : read(s.list)); };
      box.querySelectorAll('[data-turn]').forEach(function (b) { b.onclick = function () { hush(); me.page += +b.getAttribute('data-turn'); show(); var to = $('[data-turn="1"]') || $('[data-save]'); if (to) to.focus({ preventScroll: true }); }; });

      if ($('[data-again]')) $('[data-again]').onclick = function () { if (me.made) create(anyRoom()); else room(me.place, true); };
      if ($('[data-save]')) $('[data-save]').onclick = function () { if (o.save) save(me); else { me.problem = 'Saving works on the website, not in this preview.'; show(); } };
    }

    function icon(name) {
      return '<svg class="story-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">' +
        (name === 'mic' ? '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>' : '<path d="M4 10v4h4l5 4V6L8 10ZM17 9a4 4 0 0 1 0 6"/>') + '</svg>';
    }

    function say(list) { hush(); list.forEach(function (t) { var u = new root.SpeechSynthesisUtterance(t); u.lang = 'en-US'; u.rate = age === '6-8' ? 0.9 : 1; root.speechSynthesis.speak(u); }); }

    running = { end: function () { alive = false; hush(); quiet(); if (scene) scene.stop(); scene = null; game = null; } };
    if (o.at === 'rooms') pick(); else door();
  }

  root.PilotStory = { start: start, stop: stop, part: part, lookBack: lookBack, skills: skillSet, own: OWN, make: { plot: newPlot, leaks: leaks, start: startPrompt, check: checkStart, part: toPart, next: storyPrompt, step: checkStep, rest: BASE.restPrompt, told: BASE.told, whole: BASE.checkWhole } };
})(typeof window !== 'undefined' ? window : this);
