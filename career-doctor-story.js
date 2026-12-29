// Career Quest: the Doctor story. Three rooms, for all three ages, and new stories.
// The screens are the same as in career-teacher-story.js.
(function (root) {
  'use strict';

  var NAMES = { bao: 'Bao', grandma: 'Grandma', anya: 'Anya', dad: 'Dad', luna: 'Luna', tama: 'Tama', finn: 'Finn', isla: 'Isla', noor: 'Noor', malik: 'Malik', mika: 'Mika', ravi: 'Ravi', yara: 'Yara', imani: 'Imani', kai: 'Adam', diego: 'Diego', zuri: 'Zuri' };
  // Everybody from kidventure-kids.js can be in a story
  if (root.KidventureKids) root.KidventureKids.list.concat(root.KidventureKids.adults).forEach(function (k) { NAMES[k.id] = NAMES[k.id] || k.name; });
  // For the cards on the page where the child picks a room
  var CARDS = {
    'check-up': { '6-8': ['Bao’s arm hurts. Find the sore place and help him.', [['bao', 'couch'], ['grandma', 'chair']]], '9-10': ['Anya is tired every day. Find out why.', [['anya', 'couch'], ['dad', 'chair']]], '11-12': ['Grandma can’t walk well today. Find out why.', [['grandma', 'couch']]] },
    treatment: { '6-8': ['Luna needs an injection. Help her through it.', [['luna', 'bed']]], '9-10': ['Tama fell, and his arm hurts. Find out what’s wrong.', [['tama', 'bed']]], '11-12': ['Finn needs medicine. Check everything twice.', [['finn', 'bed']]] },
    waiting: { '6-8': ['Three children need you. Find out who can’t wait.', [['finn', 'sofa-1'], ['noor', 'sofa-2'], ['malik', 'sofa-3']]], '9-10': ['The room is full, and one patient gets worse.', [['mika', 'sofa-1'], ['yara', 'sofa-2'], ['bao', 'sofa-3']]], '11-12': ['The lights are out, and an ambulance is coming.', [['kai', 'sofa-1'], ['luna', 'sofa-2'], ['imani', 'sofa-3']]] }
  };

  // ---------------------------------------------------------------
  // THE WORDS
  // start: [who, what they say], one part at a time        after: how the story begins, for each way to do the activity
  // option: say = the button, then = 'who:face|words', next = the next question or 'end'
  //   helped + well: a choice that worked.   hurt + tricky + tip: a choice that hurt somebody, and how much.
  // enters: somebody who comes in with this question
  // ---------------------------------------------------------------
  var STORIES = {
    'check-up': {
    '6-8': {
      start: [['teacher', 'This is your patient, Bao. He fell off his skateboard. Tap Bao!'],
        ['bao', 'My arm hurts. Please be careful!'],
        ['grandma', 'I’m his grandma. Can you help him, doctor?'],
        ['teacher', 'You are the doctor today. First, find the place that hurts. Touch his arm gently.']],
      job: 'Touch each circle gently and look at Bao’s face. Then write down where it hurts.',
      after: ['bao:surprised|You found it so fast! What do we do now?', 'bao:smile|You checked my whole arm. What do we do now?'],
      close: 'teacher:smile|Good work, doctor! See you in two weeks, Bao.',
      more: 'When you help someone who is hurt, tell them what you are going to do. Then ask if they are ready.',
      first: 'move',
      acts: { fit: { type: 'sling', title: 'Put on the sling', job: 'Put the sling on Bao in three steps. Start with number 1.', after: 'bao:smile|My arm can rest now.' } },
      q: {
        move: { ask: 'Now you want to see how well Bao can move his arm. What do you do?', options: [
          { say: 'Lift his arm up for him', then: ['bao:sad|Ow! I wasn’t ready!'], next: 'hurt', hurt: 7, tricky: 'You moved Bao’s arm, and he wasn’t ready. That hurt him and scared him.', tip: 'Before you touch a patient, say what you are going to do. Then wait until they are ready.' },
          { say: 'Ask him to move it slowly', then: ['bao:worried|Like this? It goes up a bit. More than that hurts.'], next: 'tell', helped: 6, well: 'You let Bao move his arm by himself. He could stop when it hurt.' },
          { say: 'Tell him to be quick', then: ['bao:sad|Ow! That was too fast.'], next: 'hurt', hurt: 5, tricky: 'Bao hurried because you told him to. That made his arm hurt more.', tip: 'Give a patient time when something hurts. Slow is better than fast.' }] },
        hurt: { ask: 'That hurt Bao. Now he holds his arm close and doesn’t want to move it. What do you do?', options: [
          { say: 'Say sorry and wait a little', then: ['bao:smile|It’s better now. I can try again, but slowly.'], next: 'tell', helped: 6, well: 'You said sorry and gave Bao a break. Then he wanted to try again.' },
          { say: 'Tell him he can say “stop”', then: ['bao:smile|And then you really stop? Okay, I’ll try.'], next: 'tell', helped: 6, well: 'You gave Bao a word that stops everything. That made him feel safe with you.' },
          { say: 'Show it on your own arm', then: ['bao:thinking|Oh, only that far? I can do that.'], next: 'tell', helped: 5, well: 'You showed Bao what you wanted to see. After that he knew what to do.' }] },
        tell: { ask: 'Bao’s elbow is sore. It needs a sling and two weeks of rest. How do you tell him?', options: [
          { say: 'Tell him only about the sling', then: ['bao:happy|A sling? Cool! Then I can skate tomorrow!'], next: 'left', hurt: 6, tricky: 'You told Bao about the sling, but you left out the rest. So he thought he could skate tomorrow.', tip: 'Tell a patient everything important, even if it isn’t nice to hear. Then they know what to do.' },
          { say: 'Tell him both things kindly', then: ['bao:sad|No skating for two weeks? That’s long. But okay.'], next: 'fit', helped: 7, well: 'You told Bao everything, and you were kind about it. He was a bit sad, but he could believe you.' },
          { say: 'Show him the sling and explain', then: ['bao:thinking|My arm can lie in there? And no skating for two weeks… okay.'], next: 'fit', helped: 7, well: 'You let Bao see the sling before you put it on. So he knew what it was for.' }] },
        left: { ask: 'Bao thinks he can skate tomorrow, but he can’t. What do you do?', options: [
          { say: 'Say that you forgot a part', then: ['bao:sad|Two weeks? Oh. Thank you for telling me.'], next: 'fit', helped: 7, well: 'You noticed your mistake and told Bao the rest. That’s what a good doctor does.' },
          { say: 'Explain why his arm needs rest', then: ['bao:thinking|So it can get better? Okay, then I’ll wait.'], next: 'fit', helped: 7, well: 'You told Bao the reason. It was easier for him to wait when he knew why.' },
          { say: 'Count the days with him', then: ['bao:smile|Fourteen days. I can cross them out at home!'], next: 'fit', helped: 6, well: 'You told Bao how long he has to wait, and you made it easy to understand. Now he can count the days himself.' }] },
        fit: { ask: 'The sling is on. You want to be sure that it really helps Bao. What do you do?', options: [
          { say: 'Ask him how it feels', then: ['bao:smile|Good! It hurts less when my arm can rest.', 'grandma:happy|Thank you, doctor!'], next: 'end', helped: 7, well: 'You checked your work with your patient. Only Bao can tell you if it still hurts.' },
          { say: 'Pull it tight, so it stays', then: ['bao:worried|Ow! It’s pinching my neck.'], next: 'tight', hurt: 4, tricky: 'You wanted the sling to stay on. But it was too tight, and it pinched Bao.', tip: 'When you put something on a patient, ask how it feels. Then change it until it’s right.' },
          { say: 'Look at his arm once more', then: ['bao:smile|Is it okay like this?', 'teacher:happy|Yes, his arm lies nice and flat.'], next: 'end', helped: 6, well: 'You looked at your work again before Bao went home. That’s how doctors find small mistakes.' }] },
        tight: { ask: 'The sling is too tight, and it pinches Bao. What do you do?', options: [
          { say: 'Make it looser right away', then: ['bao:smile|Ah, that’s much better!'], next: 'end', helped: 6, well: 'You helped Bao at once when something was wrong. Now his arm can rest.' },
          { say: 'Take it off and start again', then: ['bao:happy|This time it feels soft!'], next: 'end', helped: 6, well: 'You did it a second time, slowly. It’s okay to start again when it helps your patient.' },
          { say: 'Ask him where it pinches', then: ['bao:thinking|Here, at the back. Yes, now it’s good!'], next: 'end', helped: 6, well: 'You let Bao show you the place. So you knew what you had to change.' }] } }
    },
    '9-10': {
      start: [['teacher', 'This is your patient, Anya. She is tired every day. Tap Anya!'],
        ['anya', 'I nearly fell asleep in maths today.'],
        ['dad', 'I think it’s because of her games. Can you give her some medicine, please?'],
        ['teacher', 'You are the doctor today. Don’t guess! Check Anya first, and write down what you find.']],
      job: 'Check Anya with all three tools. Your notes fill in while you work.',
      after: ['anya:thinking|You checked everything. Is something wrong with me?', 'anya:worried|You checked that again. Is something wrong with me?'],
      close: 'teacher:smile|Good work, doctor! Come back in two weeks, Anya, and tell us how you sleep.',
      more: 'When you want to find out why something happens, look for clues before you decide. Ask “what” and “how” questions.',
      first: 'say',
      acts: { medicine: { type: 'day', title: 'Find the clue', job: 'Turn the clock to see Anya’s day. Stop where you find out why she is tired.', after: 'dad:surprised|So the baby wakes her up! Can you give her medicine, so she sleeps better?' } },
      q: {
        say: { ask: 'Everything you checked looks fine. But you don’t know yet why Anya is tired. What do you tell her?', options: [
          { say: '“I don’t know yet. I’ll find out.”', then: ['anya:smile|Okay. Then ask me something!'], next: 'ask', helped: 6, well: 'You told Anya honestly that you had no answer yet. She trusted you, because you didn’t pretend.' },
          { say: '“You’re fine. You can go home.”', then: ['anya:sad|But I’m tired every day!', 'dad:confused|And what do we do now?'], next: 'stopped', hurt: 7, tricky: 'You stopped looking because the tools showed nothing. But Anya still had her problem.', tip: 'When a patient says that something is wrong, keep looking. Tools can’t show you everything.' },
          { say: '“This looks good. But I’ll keep looking.”', then: ['anya:happy|Good! I really want to know why.'], next: 'ask', helped: 6, well: 'You told Anya the good news, and you didn’t stop there. So she knew that you took her problem seriously.' }] },
        stopped: { ask: 'Anya is still tired, and you don’t know why. What do you do?', options: [
          { say: 'Say that you stopped too early', then: ['anya:smile|That’s okay. Let’s find out together.'], next: 'ask', helped: 7, well: 'You said that you had made a mistake, and you went on. Good doctors do that too.' },
          { say: 'Look at your notes again', then: ['anya:thinking|You wrote that my eyes look sleepy. That’s a clue, isn’t it?'], next: 'ask', helped: 7, well: 'You went back to your notes. There was a clue in them that you hadn’t used yet.' },
          { say: 'Ask when she feels most tired', then: ['anya:sad|In the morning. I wake up, and I’m already tired.'], next: 'ask', helped: 7, well: 'You asked Anya about her problem. Her answer told you more than the tools did.' }] },
        ask: { ask: 'Dad thinks that games make Anya tired. You want to find out if that’s true. What do you ask her?', options: [
          { say: '“What do you do before bed?”', then: ['anya:smile|I read a book. My tablet is in the kitchen at night.'], next: 'medicine', helped: 6, well: 'You asked an open question. Anya could tell you what really happens.' },
          { say: '“How did you sleep last night?”', then: ['anya:bored|Not so well. I woke up a lot.'], next: 'medicine', helped: 7, well: 'You asked about the night and not about the games. That gave you a new clue.' },
          { say: '“You play at night, right?”', then: ['anya:cross|No! You didn’t even ask me. You just think it’s true.'], next: 'blamed', hurt: 7, tricky: 'Your question already had an answer in it. Anya felt that you didn’t believe her.', tip: 'Ask questions that start with “what” or “how”. Then people can tell you what really happens.' }] },
        blamed: { ask: 'Anya is cross, because you didn’t really ask her. You still need her answers. What do you do?', options: [
          { say: 'Say sorry and ask it better', then: ['anya:smile|Okay. I read before bed, and my tablet is in the kitchen.'], next: 'medicine', helped: 7, well: 'You said sorry and tried a better question. Then Anya gave you a real answer.' },
          { say: 'Let her tell you about a night', then: ['anya:thinking|I go to bed at eight. But then I wake up a lot.'], next: 'medicine', helped: 7, well: 'You stopped asking and let Anya talk. She gave you a clue that you didn’t have before.' },
          { say: 'Write down what she says', then: ['anya:thinking|Then write this: No games at night. And I wake up a lot.'], next: 'medicine', helped: 6, well: 'You wrote down Anya’s own words. She saw that they were important to you.' }] },
        medicine: { ask: 'Now you know that noise wakes Anya up. Dad asks for medicine. What do you say to him?', options: [
          { say: '“Okay, if you want it.”', then: ['anya:worried|But I’m not ill! Do I have to take it?'], next: 'gave', hurt: 9, tricky: 'You said yes because Dad asked, not because Anya needed it. That worried her.', tip: 'A doctor doesn’t say yes only to be nice. Say what you found out, even if someone wants something else.' },
          { say: '“No. The noise is the problem.”', then: ['dad:thinking|You’re right. Medicine doesn’t make the baby quiet.'], next: 'plan', helped: 7, well: 'You said no to Dad, and you gave him the reason. So he could understand it.' },
          { say: '“Let me show you my notes.”', then: ['dad:thinking|Her heart is fine, but she wakes up at night. I see. Then it’s not about medicine.'], next: 'plan', helped: 7, well: 'You showed Dad what you had found. He could follow your clues and see the answer himself.' }] },
        gave: { ask: 'You said yes to Dad, but Anya doesn’t need any medicine. What do you do?', options: [
          { say: 'Say that your answer was wrong', then: ['dad:surprised|Oh! Good that you told us.', 'anya:smile|Phew!'], next: 'plan', helped: 8, well: 'You changed your answer when you saw that it was wrong. That’s hard, but it kept Anya safe.' },
          { say: 'Go through the clues with Dad', then: ['dad:thinking|She isn’t ill. She just wakes up at night. Then she doesn’t need medicine.'], next: 'plan', helped: 8, well: 'You looked at every clue again, together with Dad. Then you both saw what Anya really needs.' },
          { say: 'Ask another doctor to help', then: ['teacher:smile|Look at your notes. She needs quiet nights, not medicine.', 'dad:smile|Okay, that makes sense.'], next: 'plan', helped: 7, well: 'You weren’t sure, so you got advice. Doctors do that every day.' }] },
        plan: { ask: 'Anya needs quiet nights. Now you make a plan with her and Dad. How do you start?', options: [
          { say: 'Ask them what they could change', then: ['anya:thinking|The baby could sleep in your room, Dad.', 'dad:smile|Yes, we can do that tonight.'], next: 'end', helped: 7, well: 'You asked the people who know their home best. So the plan was one that they can really do.' },
          { say: 'Give them ten new rules', then: ['dad:confused|Ten rules? Where do we start?'], next: 'much', hurt: 4, tricky: 'You wanted to help with everything at once. It was too much, and Dad didn’t know where to start.', tip: 'Make a plan with one or two small steps. People can do that, and they don’t forget it.' },
          { say: 'Pick one small thing to try', then: ['dad:smile|The baby can sleep in my room. We can try that.', 'anya:happy|Yes, please!'], next: 'end', helped: 6, well: 'You kept the plan small. In two weeks you can see if it worked.' }] },
        much: { ask: 'Your plan is too long, and Dad doesn’t know where to start. What do you do?', options: [
          { say: 'Let Anya choose one rule', then: ['anya:happy|This one! The baby sleeps in Dad’s room.', 'dad:smile|We can do that tonight.'], next: 'end', helped: 6, well: 'You made the plan smaller, and your patient could decide. Now she knows what to do.' },
          { say: 'Cross out all but one', then: ['dad:smile|“The baby sleeps in my room.” Okay, that’s easy.'], next: 'end', helped: 6, well: 'You looked at your own plan and made it shorter. One clear step helps more than ten.' },
          { say: 'Ask what they can do tonight', then: ['dad:thinking|The baby can sleep in my room tonight.', 'anya:smile|Then I won’t hear him!'], next: 'end', helped: 6, well: 'You asked about one night, not about everything. That made it easy to begin.' }] } }
    },
    '11-12': {
      start: [['teacher', 'This is your patient. Everyone calls her Grandma. She walks slowly today. Tap Grandma!'],
        ['grandma', 'Hello, doctor. I can’t walk well today.'],
        ['teacher', 'You are the doctor today. First, ask her questions and find out why.']],
      job: 'Tap a picture to ask Grandma about it. Find out why she can’t walk well.',
      after: ['grandma:worried|I fell, and now it hurts when I stand up. Can you look at it?', 'grandma:worried|I fell last night, and I didn’t tell anybody. Can you look at it?'],
      close: 'teacher:smile|Good work, doctor! Come back in a week, Grandma.',
      more: 'Before you decide something important, look for proof. Compare, check your notes, and ask someone who knows more.',
      first: 'look',
      acts: { test: { type: 'legs', title: 'Examine both legs', job: 'Compare both legs. Tap three places where the sore leg looks different.', after: 'grandma:worried|Is it broken?' },
        tell: { type: 'compare', title: 'Read the X-ray', job: 'First, tap the place where Grandma’s leg looks different. Then choose what it shows.', after: 'grandma:worried|Can I go home now?' } },
      q: {
        look: { ask: 'You want to examine Grandma’s leg. She holds it with one hand and looks worried. What do you do?', options: [
          { say: 'Press on it to find the pain', then: ['grandma:cross|Ouch! Stop! You didn’t ask me!'], next: 'no', hurt: 8, tricky: 'You wanted to find the sore place fast. But you pressed on it without asking, and that hurt Grandma.', tip: 'Always ask before you touch a patient. First look, then touch very gently.' },
          { say: 'Ask if you can look at it', then: ['grandma:smile|Yes, please.'], next: 'test', helped: 7, well: 'You asked first, so Grandma could say yes. Then she was calm while you looked at her leg.' },
          { say: 'Tell her what you will do', then: ['grandma:thinking|Only look? Okay.'], next: 'test', helped: 6, well: 'You told Grandma what was coming. She knew what to expect, and she let you work.' }] },
        no: { ask: 'You hurt Grandma, and now she covers her leg. You still have to examine it. What do you do?', options: [
          { say: 'Say sorry and wait for her yes', then: ['grandma:thinking|Okay. You can look now.'], next: 'test', helped: 8, well: 'You stopped and waited for Grandma. After that you could look at her leg.' },
          { say: 'Ask her to show you the place', then: ['grandma:worried|It hurts here.'], next: 'test', helped: 8, well: 'You let Grandma show you where it hurts. You got your answer without pressing on it.' },
          { say: 'Start with the healthy leg', then: ['grandma:smile|That one is fine. Okay, now the other one.'], next: 'test', helped: 7, well: 'You began with the leg that doesn’t hurt. So Grandma could see how careful you are.' }] },
        test: { ask: 'Her ankle is thick and blue. That can happen with a broken bone, but also without one. What do you do next?', options: [
          { say: 'Take an X-ray to find out', then: ['grandma:thinking|A photo? Okay.'], next: 'tell', helped: 7, well: 'You didn’t know, so you looked for proof. An X-ray shows what you can’t see from outside.' },
          { say: 'Check if she can move her toes', then: ['grandma:smile|Yes, I can.', 'teacher:smile|Good, write that down. Now we need an X-ray too.'], next: 'tell', helped: 6, well: 'You checked one more thing and wrote it down. It didn’t answer everything, but it helps the next doctor too.' },
          { say: 'Tell her that it’s broken', then: ['grandma:worried|Oh no! How do you know that?'], next: 'sure', hurt: 6, tricky: 'You said what you believed, but you had no proof yet. That scared Grandma.', tip: 'Say what you see, and then say what you don’t know yet. Look for proof before you decide.' }] },
        sure: { ask: 'You said that the leg is broken, but you can’t know that yet. What do you do?', options: [
          { say: 'Say that you need proof first', then: ['grandma:thinking|Okay. Let’s look.'], next: 'tell', helped: 7, well: 'You took your words back and looked for proof. A doctor can change an answer.' },
          { say: 'Tell her what you really saw', then: ['grandma:thinking|Blue and thick, yes. So maybe it isn’t broken? Can you find out?'], next: 'tell', helped: 7, well: 'You went back to what you had seen with your own eyes. That was true, and it didn’t scare anyone.' },
          { say: 'Ask what another doctor thinks', then: ['teacher:thinking|I can’t see that from outside either. Let’s take an X-ray.'], next: 'tell', helped: 6, well: 'You got advice when you weren’t sure. Two people see more than one.' }] },
        tell: { ask: 'The X-ray shows a small crack in the bone. Grandma wants to go home. What do you decide?', options: [
          { say: 'Let her go home right now', then: ['grandma:happy|Good! Goodbye!', 'teacher:worried|Wait! She can’t stand on that leg.'], next: 'early', hurt: 9, tricky: 'You wanted to make Grandma happy. But her leg had no treatment yet, and walking on it could make it worse.', tip: 'First do what the patient needs, and then what the patient wants. Tell them why.' },
          { say: 'Give her a boot, then send her home', then: ['grandma:smile|A boot? Good.'], next: 'medicine', helped: 7, well: 'You chose a treatment that fits what you found. The boot holds the bone still, and Grandma can sleep at home.' },
          { say: 'Keep her here for a few hours', then: ['grandma:sad|Hmm. Okay.', 'teacher:smile|Then we have time to put on a boot and see how she walks.'], next: 'medicine', helped: 6, well: 'You chose the careful way and watched your patient. She didn’t like the waiting, but you saw how she walks with the boot.' }] },
        early: { ask: 'Grandma is on her way out, and her leg has no treatment yet. What do you do?', options: [
          { say: 'Bring her a chair and a boot', then: ['grandma:smile|Oh, a boot! Thank you, doctor.'], next: 'medicine', helped: 9, well: 'You saw your mistake and helped Grandma right away. Now her bone can’t move.' },
          { say: 'Show her the crack on the X-ray', then: ['grandma:surprised|Oh! That is my leg? Then I’ll wait.'], next: 'medicine', helped: 9, well: 'You showed Grandma the proof. When she saw the crack, she wanted the treatment.' },
          { say: 'Tell her what could happen', then: ['grandma:worried|I don’t want that. Then I need the boot, please.'], next: 'medicine', helped: 8, well: 'You told Grandma the truth about walking on a cracked bone. Then she could make a good decision.' }] },
        medicine: { ask: 'The boot is on, but her leg still hurts. You want to give her medicine for the pain. What do you do first?', options: [
          { say: 'Look for allergies in her notes', then: ['teacher:thinking|There is one! She can’t have this medicine.', 'grandma:smile|Thank you, doctor.'], next: 'end', helped: 8, well: 'You read the notes before you gave her anything. You found something important, and you could choose another medicine.' },
          { say: 'Ask what she already takes', then: ['grandma:thinking|One pill, every morning.', 'teacher:smile|Good question. I’ll choose one that fits with it.'], next: 'end', helped: 8, well: 'You asked about her other medicine first. Not every medicine goes well with every other one.' },
          { say: 'Give her extra, so it works fast', then: ['grandma:worried|So many? No!'], next: 'dose', hurt: 10, tricky: 'You wanted the pain to stop quickly. But too much medicine can make a patient very ill.', tip: 'More medicine doesn’t help more. A doctor always checks how much is safe for this patient.' }] },
        dose: { ask: 'That’s too much medicine. Grandma hasn’t taken any of it yet. What do you do?', options: [
          { say: 'Take it back and read her chart', then: ['grandma:smile|Better.', 'teacher:smile|Now it’s the right amount.'], next: 'end', helped: 10, well: 'You took the medicine back before anything happened. Then you looked up what is safe for her.' },
          { say: 'Let another doctor check it', then: ['teacher:thinking|Good that you asked. She needs much less.', 'grandma:smile|Thank you.'], next: 'end', helped: 10, well: 'You asked a second doctor to check. In hospitals, two people often look at a medicine before a patient gets it.' },
          { say: 'Start again with her notes', then: ['teacher:smile|It says how much she can have. That’s the right way.', 'grandma:smile|Good.'], next: 'end', helped: 9, well: 'You stopped and did it step by step. The notes told you what you needed to know.' }] } }
    }
    },
    'treatment': {
    '6-8': {
      start: [['teacher', 'This is your patient, Luna. She needs an injection today. Tap Luna!'],
        ['luna', 'Will it hurt? I want to know first.'],
        ['teacher', 'You are the doctor today. Show Luna what will happen. You can use her teddy.']],
      job: 'Show Luna every step on her teddy. Start with number 1.',
      after: ['luna:worried|Teddy was brave. But does it hurt a lot?'],
      close: 'teacher:smile|Good work, doctor! You were very brave, Luna.',
      more: 'Before you help someone, tell them the truth about what will happen. Then do it the way you said.',
      first: 'truth',
      acts: { after: { type: 'jab', title: 'Give the injection', job: 'Now it’s Luna’s turn. Do the same three steps as on Teddy. Start with number 1.', after: 'luna:surprised|It’s over? That was quick!' } },
      q: {
        truth: { ask: 'Luna asks if the injection hurts. What do you tell her?', options: [
          { say: '“No, you won’t feel it.”', then: ['luna:happy|Really? Nothing at all?'], next: 'lie', hurt: 8, tricky: 'You told Luna something that wasn’t true, because an injection pinches a little. Then it’s hard for her to believe you.', tip: 'Tell a patient the truth, even about things that hurt. Say it in a kind way.' },
          { say: '“It pinches. I’ll be quick.”', then: ['luna:thinking|Only a little pinch? Okay.'], next: 'ready', helped: 7, well: 'You told Luna the truth in easy words. So she knew what was coming.' },
          { say: '“A bit. You can hold Teddy.”', then: ['luna:smile|Teddy will help me!'], next: 'ready', helped: 7, well: 'You were honest, and you gave Luna something that helps her. That made her calm.' }] },
        lie: { ask: 'Luna thinks that she won’t feel anything. That isn’t true. What do you do?', options: [
          { say: 'Tell her that it pinches', then: ['luna:thinking|Oh. A little pinch? I can do that.'], next: 'ready', helped: 8, well: 'You put it right before you started. Now Luna can believe what you say.' },
          { say: 'Count how long it takes', then: ['luna:surprised|One, two, three, and it’s over? That’s short!'], next: 'ready', helped: 7, well: 'You showed Luna how short the pinch is. That was true, and it helped her.' },
          { say: 'Say sorry and explain it', then: ['luna:smile|Okay. Thank you for telling me.'], next: 'ready', helped: 8, well: 'You said that you were wrong, and you told her what will happen. A good doctor can do that.' }] },
        ready: { ask: 'Everything is clean and ready. What do you do before you give the injection?', options: [
          { say: 'Start while she looks away', then: ['luna:cross|Hey! You didn’t tell me!'], next: 'pull', hurt: 6, tricky: 'You wanted to get it over with, but Luna wasn’t ready. That scared her.', tip: 'Tell a patient when you start. Then they can keep still.' },
          { say: 'Read the name on her card', then: ['teacher:smile|It says Luna. So this one is for her.', 'luna:happy|That’s me!'], next: 'after', helped: 8, well: 'You made sure that you had the right patient. Doctors do that every single time.' },
          { say: 'Ask which arm she wants', then: ['luna:smile|This one, please!'], next: 'after', helped: 7, well: 'You let Luna choose. She could help, and that made it easier for her.' }] },
        pull: { ask: 'Luna has pulled her arm away. What do you do?', options: [
          { say: 'Say sorry and wait for her', then: ['luna:thinking|Okay. Now I’m ready.'], next: 'after', helped: 7, well: 'You gave Luna the time that she needed. After that she held still.' },
          { say: 'Breathe slowly with her', then: ['luna:smile|In… and out. That feels better.'], next: 'after', helped: 7, well: 'You helped Luna to calm down first. A calm arm hurts less.' },
          { say: 'Tell her each step again', then: ['luna:thinking|First cotton, then the pinch, then a band-aid. Okay.'], next: 'after', helped: 6, well: 'You explained it one more time. When Luna knew the steps, she could do it.' }] },
        after: { ask: 'The injection is done. What do you do before Luna goes home?', options: [
          { say: 'Ask how her arm feels', then: ['luna:smile|It pinches a tiny bit. But I’m okay!'], next: 'end', helped: 7, well: 'You checked on Luna after the injection too. Your work isn’t over when the band-aid is on.' },
          { say: 'Let her rest for a while', then: ['luna:happy|I can lie here with Teddy!', 'teacher:smile|Good idea. We always wait a little.'], next: 'end', helped: 7, well: 'You kept Luna here until you knew that she was fine. That’s safe, and it’s nice for her.' },
          { say: 'Call the next patient in', then: ['luna:confused|Wait! My arm feels funny.'], next: 'funny', hurt: 5, tricky: 'You were already thinking about the next patient. But Luna still needed you.', tip: 'After a treatment, look at your patient once more. Ask how they feel.' }] },
        funny: { ask: 'Luna says that her arm feels funny. What do you do?', options: [
          { say: 'Look at her arm', then: ['teacher:smile|It looks fine. The band-aid is good too.', 'luna:smile|Phew!'], next: 'end', helped: 7, well: 'You took a second look, and everything was fine. Now Luna knows that too.' },
          { say: 'Ask her what she feels', then: ['luna:thinking|It’s a bit warm. But it’s getting better.'], next: 'end', helped: 7, well: 'You listened to what Luna told you. A patient feels things that you can’t see.' },
          { say: 'Stay with her for a while', then: ['luna:happy|It’s gone now! Can I go home?'], next: 'end', helped: 6, well: 'You waited until Luna felt good again. That was more important than being fast.' }] } }
    },
    '9-10': {
      start: [['teacher', 'This is your patient, Tama. He fell at swimming. Tap Tama!'],
        ['tama', 'My arm hurts a lot when I move it. What’s wrong with it?'],
        ['teacher', 'That’s your job, doctor. Look at his X-ray and tell me what you see.']],
      job: 'First, tap the place where Tama’s arm looks different. Then choose what’s wrong with it.',
      after: ['tama:worried|It’s broken? Oh no! What happens now?', 'tama:worried|You looked really carefully. So it’s broken? What happens now?'],
      close: 'teacher:smile|Good work, doctor! Your bone is strong again, Tama.',
      more: 'When you have to decide something, look for proof first. Then explain your decision, so the other person understands it.',
      first: 'plan',
      acts: { care: { type: 'cast', title: 'Put on the cast', job: 'Put the cast on Tama’s arm in three steps. Start with number 1.', after: 'tama:happy|Wow, it’s really hard! What do I have to do now?' },
        race: { type: 'bone', title: 'Four weeks later', job: 'Tama is back. Slide to week 6 and see how a strong bone looks. Then slide back to today.', after: 'tama:happy|It doesn’t hurt anymore! Can I swim in the race on Saturday?' } },
      q: {
        plan: { ask: 'You found out that the bone is broken. How do you want to treat Tama’s arm?', options: [
          { say: 'Put on a cast right away', then: ['tama:thinking|A cast? Does that hurt?', 'teacher:smile|No. It only gets a bit warm.'], next: 'care', helped: 7, well: 'You found the problem, and then you chose a treatment that fits it. The bone can’t move now, so it can heal.' },
          { say: 'Send him home to rest it', then: ['tama:worried|But it moves when I walk. Ow!'], next: 'still', hurt: 7, tricky: 'You wanted Tama to rest, and rest is good. But a broken bone still moves at home, and that hurts.', tip: 'First ask what the problem needs. A broken bone has to keep still.' },
          { say: 'Show him the X-ray first', then: ['tama:surprised|That gap is in my arm? Can you close it?', 'teacher:smile|It closes by itself, but it has to keep still. A cast does that.'], next: 'care', helped: 7, well: 'You showed Tama what you found before you did anything. So he understood why he needs the treatment.' }] },
        still: { ask: 'Tama’s bone still moves, and that hurts. What do you do?', options: [
          { say: 'Give him a cast after all', then: ['tama:smile|Okay. I just want it to stop.'], next: 'care', helped: 7, well: 'You saw that your first plan didn’t work, and you changed it. Now the bone gets what it needs.' },
          { say: 'Ask him when it hurts most', then: ['tama:worried|When I turn my hand. Ow!', 'teacher:thinking|So it has to keep still. A cast can do that.'], next: 'care', helped: 7, well: 'You asked a good question, and the answer helped you. It showed you what the arm needs.' },
          { say: 'Hold his arm still for him', then: ['tama:smile|Oh, that’s much better.', 'teacher:smile|You see? A cast does the same, all day long.'], next: 'care', helped: 7, well: 'You tried something and watched what happened. It helped, so you knew which treatment was right.' }] },
        care: { ask: 'Tama goes home with his cast. What do you tell him?', options: [
          { say: '“See you in four weeks!”', then: ['tama:happy|Okay! Then I’ll go swimming now!'], next: 'swim', hurt: 6, tricky: 'You told Tama when to come back, but not how to look after his cast. So he nearly went swimming with it.', tip: 'Before a patient goes home, tell them what to do and what not to do. They can’t know it by themselves.' },
          { say: '“Keep it dry and rest your arm.”', then: ['tama:thinking|No swimming for four weeks? Okay.'], next: 'race', helped: 7, well: 'You gave Tama clear rules for his cast. He didn’t like all of them, but he knew what to do.' },
          { say: '“Call me if it hurts more.”', then: ['tama:thinking|Okay. And I keep it dry, right?', 'teacher:smile|Right, and no sport with that arm.'], next: 'race', helped: 6, well: 'You told Tama when he should ask for help. That way small problems don’t get big.' }] },
        swim: { ask: 'A cast must stay dry. What do you do?', options: [
          { say: 'Stop him and explain why', then: ['tama:surprised|It gets soft in the water? I didn’t know that!'], next: 'race', helped: 7, well: 'You gave Tama the reason and not only a rule. Now he understands why he has to wait.' },
          { say: 'Write the rules on a card', then: ['tama:smile|Dry, no sport, four weeks. I’ll put it on my door.'], next: 'race', helped: 7, well: 'You gave Tama something to take home. He can read it when he isn’t sure.' },
          { say: 'Let him ask you questions', then: ['tama:thinking|Can I shower? Can I write?', 'teacher:smile|Yes, with a bag around it. And write with the other hand.'], next: 'race', helped: 6, well: 'You took time for the things that Tama wanted to know. He thought of things that you had forgotten.' }] },
        race: { ask: 'There’s still a thin line in the bone. Tama wants to race on Saturday. What do you decide?', options: [
          { say: 'Say yes, because nothing hurts', then: ['tama:happy|Yes! I’m going to win!'], next: 'risk', hurt: 9, tricky: 'You looked at how Tama feels, but not at the X-ray. The bone wasn’t strong enough yet.', tip: 'Check what you can see and not only what you hear. No pain doesn’t always mean that it’s healed.' },
          { say: 'Say no and show him the line', then: ['tama:sad|Oh. There’s really a line. That’s so unfair.'], next: 'off', helped: 8, well: 'You said no, and you had proof for it. Tama was sad, but he could see the reason.' },
          { say: 'Say no and plan two more weeks', then: ['tama:sad|Two weeks? Then I’ll miss it. But I can do the next race.'], next: 'off', helped: 7, well: 'You gave Tama a clear answer and a new date. So he knew what he was waiting for.' }] },
        risk: { ask: 'You said yes, but the bone could break again. What do you do?', options: [
          { say: 'Tell him that you were wrong', then: ['tama:sad|So I can’t race? Okay. I don’t want to break it again.'], next: 'off', helped: 9, well: 'You changed your decision when you saw that it wasn’t safe. That’s hard, but it protects your patient.' },
          { say: 'Look at the X-ray with him', then: ['tama:surprised|Oh, there’s still a line. It isn’t closed.'], next: 'off', helped: 9, well: 'You went back to the X-ray, and this time you used it. Tama could see it himself.' },
          { say: 'Ask another doctor to look', then: ['teacher:thinking|I see a line there. He has to wait.', 'tama:sad|Okay.'], next: 'off', helped: 8, well: 'You weren’t sure, so you got a second opinion. Two people see more than one.' }] },
        off: { ask: 'Two weeks later the line is gone, and the cast comes off. Tama’s arm is weak now. What do you do?', options: [
          { say: 'Show him easy exercises', then: ['tama:smile|Up and down, ten times. I can do that at home.'], next: 'end', helped: 7, well: 'You helped Tama to get strong step by step. Healing doesn’t stop when the cast is off.' },
          { say: 'Tell him to train a lot', then: ['tama:worried|Ow! It’s shaking!'], next: 'weak', hurt: 5, tricky: 'You wanted Tama to get strong quickly. But his arm did nothing for six weeks, and that was too much.', tip: 'After a long break, start small. Then do a bit more every day.' },
          { say: 'Check how far it can move', then: ['tama:thinking|Up to here. The other one goes higher.', 'teacher:smile|Good. Write that down, and check it again next week.'], next: 'end', helped: 7, well: 'You looked at what Tama’s arm can do today. Next time you can see if it got better.' }] },
        weak: { ask: 'Tama’s arm shakes, and he looks worried. What do you do?', options: [
          { say: 'Stop and let it rest', then: ['tama:smile|It’s better now. I’ll go slower.'], next: 'end', helped: 7, well: 'You saw that it was too much, and you stopped. Then his arm could calm down.' },
          { say: 'Make a plan with small steps', then: ['tama:happy|First with nothing, then with a book. Cool!'], next: 'end', helped: 7, well: 'You changed your plan, so it fits Tama. Now he can get a little stronger every day.' },
          { say: 'Ask where it feels weak', then: ['tama:thinking|Here, near my hand. The rest is okay.'], next: 'end', helped: 6, well: 'You asked before you went on. Now you know which part needs more time.' }] } }
    },
    '11-12': {
      start: [['teacher', 'This is your patient, Finn. He fell on a mountain, and his hand hurts. Tap Finn!'],
        ['finn', 'It hurts a lot. Can I have something for it, please?'],
        ['teacher', 'You are the doctor today. Read his chart before you give him any medicine.']],
      job: 'Read Finn’s chart. Choose the right bottle, and then fill the cup to the right number.',
      after: ['finn:smile|It tastes like grapes! Can I go home now?', 'finn:thinking|You looked at my chart twice. That’s good, right? Can I go home now?'],
      close: 'teacher:smile|Good work, doctor! Now everyone gets the right treatment.',
      more: 'Before you use an answer, check that it belongs to the right person. A second look can stop a mistake.',
      first: 'home',
      lead: { yara: 'teacher:worried|Now we have to help Yara too. She’s in another room, and she’s sad.' },
      acts: { tell: { type: 'names', title: 'Whose X-ray is it?', job: 'Ask each child where it hurts. Then tap the X-ray that fits.', after: 'finn:worried|So the broken bone is mine?' } },
      q: {
        home: { ask: 'The list says that nothing is broken. But Finn’s hand is swollen, and it still hurts. What do you do?', options: [
          { say: 'Send him home with medicine', then: ['finn:happy|Great! Ow, the door is heavy.'], next: 'door', hurt: 8, tricky: 'You believed the list and not what you saw. Finn’s hand told you that something was wrong.', tip: 'When two things don’t fit together, check them again. A list can be wrong.' },
          { say: 'Look at the X-ray yourself', then: ['finn:worried|Is something wrong?', 'teacher:thinking|We don’t know yet. That’s why we look.'], next: 'tell', helped: 8, well: 'You didn’t only trust the list. You wanted to see it with your own eyes.' },
          { say: 'Ask him to move his fingers', then: ['finn:worried|Ow! These two hurt a lot.', 'teacher:thinking|Then we should look at the X-ray again.'], next: 'tell', helped: 7, well: 'You checked Finn’s hand once more. What you saw didn’t fit the list, and you noticed it.' }] },
        door: { ask: 'Finn can’t open the door with his sore hand. What do you do?', options: [
          { say: 'Call him back and look again', then: ['finn:thinking|You think there’s more? Okay.'], next: 'tell', helped: 8, well: 'You changed your mind when you saw a new clue. That was the right moment to stop him.' },
          { say: 'Ask him how bad it is', then: ['finn:sad|Really bad. I didn’t want to say it.'], next: 'tell', helped: 7, well: 'You asked, and Finn told you something important. Some patients don’t say it by themselves.' },
          { say: 'Check the list for mistakes', then: ['teacher:surprised|Look, three X-rays came at the same time.', 'finn:worried|Maybe they mixed them up?'], next: 'tell', helped: 8, well: 'You looked for the mistake and not for an excuse. That brought you to the real problem.' }] },
        tell: { ask: 'Two names were on the wrong X-rays. A bone in Finn’s hand is broken. What do you tell him?', options: [
          { say: 'Say that it broke just now', then: ['finn:confused|Just now? But I only sat here.'], next: 'hide', hurt: 9, tricky: 'You tried to hide the mistake. Finn noticed that it didn’t make sense, and then he couldn’t trust you.', tip: 'When something went wrong, say it. People need the truth about their own body.' },
          { say: 'Say that we made a mistake', then: ['finn:thinking|Oh. Thanks for telling me. What happens now?'], next: 'yara', helped: 8, well: 'You told Finn about the mistake, even though it was hard. So he can still trust you.' },
          { say: 'Show him his own X-ray', then: ['finn:surprised|Oh! So that’s why it hurts next to my thumb.'], next: 'yara', helped: 7, well: 'You let Finn see the proof. He understood what happened, and he could ask about it.' }] },
        hide: { ask: 'What you said isn’t true, and Finn noticed it. What do you do?', options: [
          { say: 'Tell him what really happened', then: ['finn:thinking|The names were wrong? Okay. Better now than tomorrow.'], next: 'yara', helped: 9, well: 'You told the truth after all. It was late, but it was still in time to help Finn.' },
          { say: 'Say sorry and start again', then: ['finn:smile|It’s okay. Everybody makes mistakes.'], next: 'yara', helped: 9, well: 'You said sorry, and you meant it. After that Finn could listen to you again.' },
          { say: 'Show him the wrong names', then: ['finn:surprised|That’s Yara’s name on my hand!'], next: 'yara', helped: 8, well: 'You showed Finn the mistake and didn’t hide it. Now he knows why it happened.' }] },
        yara: { ask: 'Yara got the wrong answer too. She thinks that her hand is broken. What do you do?', options: [
          { say: 'Call Yara and tell her now', then: ['teacher:smile|Yara is so happy! She thought that she needed a cast.', 'finn:smile|Good for her!'], next: 'end', helped: 8, well: 'You thought about the other patient too. One mistake can touch more than one person.' },
          { say: 'Correct both charts first', then: ['teacher:smile|Good. Now every doctor sees the right names. Then we call Yara.', 'finn:smile|And I get my cast.'], next: 'end', helped: 8, well: 'You fixed the mistake at the place where it started. So nobody can use the wrong chart again.' },
          { say: 'Wait until she comes back', then: ['teacher:worried|She’s on her way to get a cast that she doesn’t need!'], next: 'late', hurt: 8, tricky: 'You had an important answer for Yara, but you waited. In that time she nearly got the wrong treatment.', tip: 'When you find a mistake, tell everybody who needs to know. Do it right away.' }] },
        late: { ask: 'Yara will get a cast on a healthy hand. What do you do?', options: [
          { say: 'Phone the cast room right now', then: ['teacher:smile|They stopped just in time.', 'finn:smile|Phew! That was close.'], next: 'end', helped: 8, well: 'You were quick when it mattered. Your call stopped the wrong treatment.' },
          { say: 'Run there and stop them', then: ['teacher:smile|You made it! Yara is laughing already.'], next: 'end', helped: 8, well: 'You didn’t wait for somebody else. You found Yara and put it right.' },
          { say: 'Send a nurse with her X-ray', then: ['teacher:smile|The nurse showed it to them. No cast for Yara!'], next: 'end', helped: 7, well: 'You used your team, and you sent the proof along. So nobody had to guess.' }] } }
    }
    },
    'waiting': {
    '6-8': {
      start: [['teacher', 'You are the doctor today, and three patients are waiting. Tap the board!'],
        ['teacher', 'Some patients can wait a little, and some can’t. The one who needs help the most goes first.']],
      job: 'Tap the patients one by one and listen. Who needs help the most?',
      after: ['malik:thinking|I’m… first? Thank… you.', 'malik:thinking|It’s… my turn? Thank… you.'],
      close: 'teacher:smile|Good work, doctor! You helped all three.',
      more: 'When many people need you, ask who can’t wait. Then help the others too.',
      first: 'malik',
      lead: { finn: 'finn:smile|Is it my turn now? I feel great!' },
      acts: { calm: { type: 'mask', title: 'Help Malik breathe', job: 'Help Malik in three steps. Start with number 1.', after: 'malik:smile|Thank you, doctor. I can talk again!' },
        finn: { type: 'knee', title: 'Look after Noor’s knee', job: 'Help Noor’s knee in three steps. Start with number 1.', after: 'noor:happy|It doesn’t sting anymore!' } },
      q: {
        malik: { ask: 'It’s hard for Malik to breathe. What do you do?', options: [
          { say: 'Take him in right now', then: ['malik:worried|Thank… you…', 'teacher:smile|Here’s his mask. Help him to put it on.'], next: 'calm', helped: 8, well: 'You saw that Malik couldn’t wait, and you helped him at once. That’s the most important thing in a waiting room.' },
          { say: 'Help him to sit up first', then: ['malik:thinking|That’s… a bit better.', 'teacher:smile|Good. Now he needs his mask.'], next: 'calm', helped: 7, well: 'You helped Malik before you did anything else. Sitting up made it easier for him.' },
          { say: 'Ask him to wait a little', then: ['malik:worried|I… can’t…'], next: 'worse', hurt: 9, tricky: 'You asked Malik to wait, but breathing can’t wait. It got harder and harder for him.', tip: 'When someone can’t breathe well, help them first. Everything else can wait.' }] },
        worse: { ask: 'Now Malik can’t even talk. What do you do?', options: [
          { say: 'Call for help right away', then: ['teacher:worried|I’m here! I have his mask. Let’s put it on together.'], next: 'calm', helped: 9, well: 'You called for help when it got serious. Nobody has to do that alone.' },
          { say: 'Give him the mask now', then: ['teacher:smile|Yes, that’s what he needs. Here it is!'], next: 'calm', helped: 9, well: 'You stopped waiting and helped Malik. He got better quickly.' },
          { say: 'Sit with him and stay calm', then: ['malik:thinking|In… and out…', 'teacher:smile|Good. Now he needs his mask.'], next: 'calm', helped: 7, well: 'You were calm, and that helped Malik too. When a patient is scared, breathing is even harder.' }] },
        calm: { ask: 'Malik can breathe again. Noor is waiting too. What do you do before you go to Noor?', options: [
          { say: 'Check how he breathes now', then: ['malik:smile|In and out. It’s easy now!', 'teacher:smile|Good. Then Noor is next.'], next: 'finn', helped: 7, well: 'You looked at Malik once more before you left. So you knew that he was really better.' },
          { say: 'Take the mask off again', then: ['malik:worried|Oh… it’s hard… again.'], next: 'off', hurt: 8, tricky: 'You stopped helping Malik as soon as he felt better. But he wasn’t ready yet.', tip: 'When a patient feels better, don’t stop too early. Check first if they still need help.' },
          { say: 'Ask a nurse to sit with him', then: ['malik:happy|We’re talking about football!', 'teacher:smile|Great. Then Noor is next.'], next: 'finn', helped: 7, well: 'You made sure that Malik wasn’t alone. Now you had time for Noor, and he was safe.' }] },
        off: { ask: 'Malik still needs his mask. What do you do?', options: [
          { say: 'Put it back on right away', then: ['malik:smile|Ah… that’s better.', 'teacher:smile|He can keep it on. Noor is next.'], next: 'finn', helped: 8, well: 'You saw that something was wrong, and you fixed it fast. Malik could breathe well again.' },
          { say: 'Say sorry and help him', then: ['malik:smile|It’s okay. I can breathe again.', 'teacher:smile|He can keep it on. Noor is next.'], next: 'finn', helped: 8, well: 'You told Malik that it was a mistake, and you put it right. That’s how patients can trust you.' },
          { say: 'Call a nurse to help you', then: ['teacher:smile|The nurse put it on and stays with him. Noor is next.'], next: 'finn', helped: 8, well: 'You got help quickly when Malik needed it. Two people can do more than one.' }] },
        finn: { ask: 'Now it’s Finn’s turn. He feels great. What do you do?', options: [
          { say: 'Do his check-up now', then: ['finn:happy|Look, I’m much taller than last year!'], next: 'end', helped: 7, well: 'You took Finn seriously, even though he isn’t ill. A check-up helps people to stay healthy.' },
          { say: 'Send him home again', then: ['finn:confused|But what about my check-up?'], next: 'skip', hurt: 4, tricky: 'You sent Finn away because he feels fine. But he came for a check-up, and he waited for it.', tip: 'Healthy people need a doctor too. A check-up can find small things early.' },
          { say: 'Ask if anything hurts', then: ['finn:thinking|No. But my tooth is loose!', 'teacher:smile|Good to know. Write that down.'], next: 'end', helped: 7, well: 'You asked, even though Finn looked fine. You found out something that you couldn’t see.' }] },
        skip: { ask: 'Finn waited a long time for his check-up. What do you do?', options: [
          { say: 'Say sorry and call him in', then: ['finn:smile|Okay! Can I go on the scale first?'], next: 'end', helped: 7, well: 'You noticed your mistake and put it right. Finn got the check-up that he came for.' },
          { say: 'Listen to his heart', then: ['finn:happy|Boom, boom! Is it strong?', 'teacher:smile|Very strong!'], next: 'end', helped: 7, well: 'You started the check-up after all. Now you know that Finn’s heart is fine.' },
          { say: 'Measure how tall he is', then: ['finn:surprised|Wow, I grew so much!'], next: 'end', helped: 6, well: 'You checked how Finn grows. Doctors write that down every year.' }] } }
    },
    '9-10': {
      start: [['teacher', 'You are the doctor today, and the waiting room is full. Tap the board!'],
        ['teacher', 'Everyone here will get help. But some patients need it sooner than others. Find out who.']],
      job: 'Tap the patients one by one and listen. Then decide who goes first.',
      after: ['yara:smile|Thank you! It really hurts.', 'yara:smile|It’s my turn? Good. It really hurts.'],
      close: 'teacher:smile|Good work, doctor! You noticed it in time.',
      more: 'Look again, even when you already have a plan. When something changes, change your plan too.',
      first: 'watch',
      lead: { over: 'mika:thinking|I’m staying here tonight? Will you be here too?' },
      acts: { list: { type: 'recheck', title: 'Check Mika again', job: 'Check Mika with all three tools. Your notes fill in while you work.', after: 'mika:sad|I don’t feel good.' } },
      q: {
        watch: { ask: 'You’re helping Yara. But Mika is very quiet now, and her cheeks are red. What do you do?', options: [
          { say: 'Finish the list as planned', then: ['mika:sad|I’m… so cold.', 'teacher:worried|Cold? But it’s warm in here!'], next: 'quiet', hurt: 8, tricky: 'You followed your list, but Mika had changed. Red cheeks and a quiet voice can mean that someone is getting worse.', tip: 'Look at the people who are waiting again and again. A patient can get worse in a short time.' },
          { say: 'Go and look at Mika', then: ['mika:sad|My ear hurts a lot more now.'], next: 'list', helped: 8, well: 'You noticed that something was different, and you checked it. A quiet patient isn’t always a patient who is fine.' },
          { say: 'Ask a nurse to look at Mika', then: ['teacher:worried|The nurse says that Mika feels hot. You should check that.'], next: 'list', helped: 7, well: 'You couldn’t be in two places, so you used your team. That way nobody was forgotten.' }] },
        quiet: { ask: 'Mika feels cold in a warm room, and now she’s shaking. What do you do?', options: [
          { say: 'Go to Mika right now', then: ['mika:sad|Can you help me?'], next: 'list', helped: 8, well: 'You stopped what you were doing and went to the patient who needed you most. That was the right moment to change your plan.' },
          { say: 'Bring a blanket and sit down', then: ['mika:sad|Thank you. My ear is really bad.'], next: 'list', helped: 7, well: 'You helped Mika, and you listened too. So you heard that the ear got worse.' },
          { say: 'Ask a nurse to help Yara', then: ['teacher:smile|The nurse is with Yara. Now you have time for Mika.'], next: 'list', helped: 7, well: 'You used your team when it was too much for one doctor. Now both patients have somebody.' }] },
        list: { ask: 'Mika has a high temperature now. But Bao is next on the list. What do you do?', options: [
          { say: 'Change the list. Mika is next.', then: ['bao:thinking|Okay. Mika looks really ill.', 'mika:smile|Thank you.'], next: 'over', helped: 8, well: 'You changed your order when you had new facts. A list is only good while it’s true.' },
          { say: 'Take Mika and tell Bao why', then: ['bao:smile|I get it. A band-aid can wait.'], next: 'over', helped: 7, well: 'You decided quickly, and you explained it. So Bao knew why he had to wait.' },
          { say: 'Take Bao first, he’s quick', then: ['mika:sad|How long… is it?'], next: 'same', hurt: 7, tricky: 'You thought that a few minutes don’t matter. But Mika was getting worse, and Bao’s band-aid could wait.', tip: 'Ask who needs help most, not who is the fastest. Then change the order if you have to.' }] },
        same: { ask: 'Mika can’t sit up anymore. What do you do?', options: [
          { say: 'Take Mika in now', then: ['mika:smile|I can lie down? That’s better.', 'bao:smile|Go ahead. I’m fine.'], next: 'over', helped: 8, well: 'You changed your decision, and you did it fast. Mika got help before it got really bad.' },
          { say: 'Let a nurse do the band-aid', then: ['bao:smile|Thanks! Now you can help Mika.', 'mika:smile|Phew.'], next: 'over', helped: 8, well: 'You gave the easy job to somebody else. So you had time for the patient who needed a doctor.' },
          { say: 'Say sorry and help Mika', then: ['mika:sad|It’s okay. I’m so tired.'], next: 'over', helped: 7, well: 'You saw your mistake and turned around. Your patient was more important than your plan.' }] },
        over: { ask: 'Mika stays here tonight, and another doctor takes over. What do you tell that doctor?', options: [
          { say: 'Say what changed, and when', then: ['teacher:smile|First a sore ear, and one hour later a high temperature. Thank you!'], next: 'end', helped: 8, well: 'You told the other doctor the whole story in a few words. Now nobody has to start from zero.' },
          { say: 'Go through your notes together', then: ['teacher:smile|Heart fast, eyes tired, temperature high. That’s very clear.'], next: 'end', helped: 7, well: 'You wrote everything down, and now it helps the next doctor. Good notes work even when you’re at home.' },
          { say: 'Tell them that Mika is ill', then: ['teacher:confused|How ill? And since when?'], next: 'more', hurt: 5, tricky: 'You knew a lot about Mika, but you didn’t say it. The other doctor couldn’t work with that.', tip: 'When someone takes over from you, tell them what you know. Say what happened, what you found and what comes next.' }] },
        more: { ask: 'The other doctor needs to know more. What do you do?', options: [
          { say: 'Read out what you wrote', then: ['teacher:smile|Ah, a high temperature. Good that you wrote it down.'], next: 'end', helped: 7, well: 'You used your notes, and they had the answer. That’s what notes are for.' },
          { say: 'Tell it from the start', then: ['teacher:smile|First the ear, then Mika got quiet. Now I understand.'], next: 'end', helped: 7, well: 'You told it in the right order. So the other doctor could see how it got worse.' },
          { say: 'Go to Mika together', then: ['mika:smile|Two doctors? Wow.', 'teacher:smile|Now I’ve seen it too.'], next: 'end', helped: 7, well: 'You showed the other doctor your patient. Mika also knows now who helps tonight.' }] } }
    },
    '11-12': {
      start: [['teacher', 'A storm turned off the power, and you are the doctor tonight. Tap Adam!'],
        ['kai', 'My breathing machine still works. But how long will the battery last?'],
        ['luna', 'I got wet in the rain. I’m really cold.'],
        ['imani', 'It’s so dark. I can’t see the stairs.'],
        ['teacher', 'Our battery can’t run everything. Adam’s machine stays on. You choose three more things.']],
      job: 'Choose three things for the battery, and see what happens. You can change it.',
      after: ['imani:smile|I can see the stairs now, and Luna isn’t cold anymore. Thank you!', 'luna:sad|I’m still so cold. And my clothes are all wet.', 'imani:worried|I still can’t see the stairs. How do I get down?', 'teacher:smile|Imani can see, and Luna is warm. We can push the doors by hand.', 'luna:sad|It’s so dark in here. And I’m still so cold.'],
      close: 'teacher:smile|Good work, doctor! The lights are on again, and everyone is safe.',
      more: 'When a lot happens at once, ask what can’t wait. And when another doctor can help better, let them take over.',
      first: 'radio',
      lead: { dark: 'imani:worried|I still can’t see the stairs. How do I get down?', radio: 'teacher:thinking|Listen, they’re calling us on the radio!', hand: 'teacher:thinking|Mika needs a doctor who knows all about bones. You’re a different kind of doctor, and that’s okay.' },
      view: { radio: ['drive', 'teacher:surprised|Look outside! An ambulance is driving to us through the storm.'], hand: ['arrive', 'teacher:smile|The ambulance is here! This is Mika. She fell, and she can’t stand on her leg.'] },
      begin: {"phone":["radio"],"doors":["radio"],"cold":["cold","radio"],"dark":["dark","radio"],"both":["cold","dark","radio"]},
      acts: { hand: { type: 'ready', title: 'Get the room ready', job: 'Read your notes about the new patient. Then pick the three things that you need.', after: 'teacher:smile|Everything is ready. The ambulance is here in two minutes!' } },
      q: {
        cold: { ask: 'Luna got wet in the rain, and she’s still very cold. What do you do?', options: [
          { say: 'Find her some dry clothes', then: ['luna:smile|These are way too big. But they’re dry!', 'teacher:smile|Good. And here’s a blanket on top.'], next: 'next', helped: 8, well: 'You found out what made Luna so cold, and you fixed that first. After that she could get warm.' },
          { say: 'Get a normal blanket for her', then: ['luna:smile|That’s nice and warm. Thank you!', 'teacher:smile|I’ll find her something dry to wear too.'], next: 'next', helped: 8, well: 'You warmed Luna up without the battery. When one way doesn’t work, you can look for another one.' },
          { say: 'Ask her to wait until morning', then: ['luna:sad|That’s so long. I can’t stop shaking.'], next: 'freeze', hurt: 7, tricky: 'You wanted Luna to wait, but she was wet and very cold. She only got colder.', tip: 'When somebody is shaking from the cold, warm them up soon. It doesn’t go away by itself.' }] },
        freeze: { ask: 'Luna can’t stop shaking now. What do you do?', options: [
          { say: 'Say sorry and get a blanket', then: ['luna:smile|It’s okay. I’m getting warmer already.'], next: 'next', helped: 7, well: 'You told Luna that it was a mistake, and you fixed it. Now she knows that you listen to her.' },
          { say: 'Ask everyone for warm things', then: ['kai:smile|I have a blanket in my bag. Take it!', 'luna:smile|Oh, that’s warm. Thanks, Adam!'], next: 'next', helped: 7, well: 'You didn’t have to solve it alone. Somebody in the waiting room had just what Luna needed.' },
          { say: 'Give her dry clothes at once', then: ['luna:smile|That’s better. I’m not shaking so much now.', 'teacher:smile|And here’s a blanket for you.'], next: 'next', helped: 8, well: 'You looked at Luna again and changed your plan. Good doctors do that all the time.' }] },
        dark: { ask: 'Imani still can’t see the stairs, and it’s easy to fall there. What do you do?', options: [
          { say: 'Give her a flashlight', then: ['imani:smile|Now I can see where I’m going!'], next: 'next', helped: 8, well: 'You gave Imani light without using the battery. Now she can walk around safely.' },
          { say: 'Send a nurse with her', then: ['teacher:smile|The nurse has a flashlight for her, and walks next to her.', 'imani:smile|Good, then I won’t fall.'], next: 'next', helped: 8, well: 'You made sure that Imani wasn’t alone in the dark. Somebody was there to hold her arm.' },
          { say: 'Tell her to be careful', then: ['imani:worried|I’ll try. Oh no, I nearly fell!'], next: 'stairs', hurt: 7, tricky: 'You warned Imani, but she still couldn’t see anything. So she nearly fell.', tip: 'When a place isn’t safe, change something there. In the dark, being careful isn’t enough.' }] },
        stairs: { ask: 'Imani nearly fell, and other people use the stairs too. What do you do?', options: [
          { say: 'Close the stairs for now', then: ['imani:smile|Good. I’ll wait here where it’s safe.', 'teacher:smile|And here’s a flashlight for you.'], next: 'next', helped: 8, well: 'You thought about everybody, not only about Imani. Now nobody can fall there.' },
          { say: 'Put a lamp next to them', then: ['imani:smile|Now I can see every step!', 'teacher:smile|And here’s a flashlight for you.'], next: 'next', helped: 8, well: 'You made the dark place itself safer. That helps everybody who walks there tonight.' },
          { say: 'Say sorry and walk with her', then: ['imani:smile|Thanks. It’s easier with you.', 'teacher:smile|Here, she can have my flashlight.'], next: 'next', helped: 7, well: 'You said sorry and helped Imani yourself. She felt safe with you there.' }] },
        radio: { ask: 'The ambulance is bringing somebody who fell in the storm. What do you do?', options: [
          { say: 'Say “okay” and hang up', then: ['teacher:confused|And what do we need? A bed? A blanket?'], next: 'again', hurt: 6, tricky: 'You knew that somebody was coming, but not what they needed. So your team couldn’t get ready.', tip: 'When a patient is on the way, ask questions first. Then you can prepare the right things.' },
          { say: 'Ask what happened', then: ['teacher:thinking|They say: a fall in the dark. The patient is awake, very cold, and can’t walk.'], next: 'hand', helped: 8, well: 'You asked for the facts before the patient was here. That gave your team time.' },
          { say: 'Ask how the patient is', then: ['teacher:thinking|They say: awake, but very cold. And the patient can’t walk.'], next: 'hand', helped: 8, well: 'You found out what matters most. Now you know what to get ready.' }] },
        again: { ask: 'You don’t know what the patient needs. What do you do?', options: [
          { say: 'Call the ambulance back', then: ['teacher:smile|They say: awake, very cold, and can’t walk. Good that you asked.'], next: 'hand', helped: 8, well: 'You called again, even though it felt silly. Asking twice is better than not knowing.' },
          { say: 'Ask for the three main facts', then: ['teacher:smile|Awake, very cold, can’t walk. That’s all we need.'], next: 'hand', helped: 8, well: 'You asked a short and clear question. In an emergency that saves time.' },
          { say: 'Let your helper ask them', then: ['teacher:smile|I have them on the radio. Awake, very cold, can’t walk.'], next: 'hand', helped: 7, well: 'You got help from somebody with more practice. The facts came in time.' }] },
        hand: { ask: 'A bone doctor has to take over for Mika now. What do you do first?', options: [
          { say: 'Call the bone doctor', then: ['teacher:smile|She’s on her way. She’ll look after Mika tonight.'], next: 'end', helped: 8, well: 'You knew what you can do yourself, and what another doctor can do better. So Mika got the right help.' },
          { say: 'Explain it to Mika', then: ['teacher:smile|Mika feels better now. She knows who will help her, and why.'], next: 'end', helped: 8, well: 'You told Mika what happens next before a new person came in. That way it was less scary for her.' },
          { say: 'Write down the facts', then: ['teacher:smile|Good. Now the next doctor knows what happened, and where it hurts.'], next: 'end', helped: 8, well: 'You wrote everything down before you gave Mika to somebody else. So she doesn’t have to tell it all again.' }] } }
    }
    }
  };

  // What the picture shows while the words are said. One beat for each part of the start.
  // away: who is not in the room       hall: a look through the door
  // dress: what somebody wears or how they hold an arm, from the start or from a question on
  var STAGE = {
    'check-up': {
      '6-8': { act: 'chart', keys: ['first', 'more'], dress: { start: { bao: { arms: 'sore' } }, fit: { bao: { arms: 'cradle', wear: 'sling' } } }, beats: [
        { light: 'bao', people: { bao: 'sad', grandma: 'worried' } }, { light: 'bao', mood: 'worried' }, { light: 'grandma', mood: 'worried' }, { light: 'chart', mood: 'smile' }] },
      '9-10': { act: 'chart', keys: ['once', 'again'], dress: {}, beats: [
        { light: 'anya', people: { anya: 'bored', dad: 'worried' } }, { light: 'anya', mood: 'bored' }, { light: 'dad', mood: 'worried' }, { light: 'chart', mood: 'smile' }] },
      '11-12': { act: 'chart', keys: ['pain', 'stairs'], dress: { medicine: { grandma: { wear: 'boot' } } }, beats: [
        { light: 'grandma', people: { grandma: 'worried' } }, { light: 'grandma', mood: 'worried', arms: 'leg' }, { light: 'chart', mood: 'smile' }] }
    },
    treatment: {
      '6-8': { act: 'teddy', keys: ['all'], dress: { after: { luna: { arms: 'down', wear: 'jab' } } }, beats: [
        { light: 'luna', people: { luna: 'worried' } }, { light: 'luna', mood: 'worried' }, { light: 'teddy', mood: 'smile' }] },
      '9-10': { act: 'teddy', keys: ['seen', 'again'], dress: { start: { tama: { arms: 'cradle' } }, care: { tama: { arms: 'cradle', wear: 'cast' } }, off: { tama: { arms: 'sore', wear: undefined } } }, beats: [
        { light: 'tama', people: { tama: 'sad' } }, { light: 'tama', mood: 'worried' }, { light: 'teddy', mood: 'smile' }] },
      '11-12': { act: 'teddy', keys: ['right', 'again'], dress: { start: { finn: { arms: 'sore' } } }, beats: [
        { light: 'finn', people: { finn: 'sad' } }, { light: 'finn', mood: 'worried' }, { light: 'teddy', mood: 'smile' }] }
    },
    waiting: {
      '6-8': { act: 'board', keys: ['first', 'late'], dress: { start: { noor: { arms: 'hold' }, malik: { arms: 'hold' } }, calm: { malik: { arms: 'hold', wear: 'breathe' } }, off: { malik: { arms: 'hold', wear: undefined } }, finn: { noor: { arms: 'down' } } }, soon: { finn: { malik: { arms: 'hold', wear: 'breathe' } } }, beats: [
        { light: 'board', people: { malik: 'worried', noor: 'thinking', finn: 'smile' } }, { light: 'board', mood: 'smile' }] },
      '9-10': { act: 'board', keys: ['first', 'late'], dress: { start: { yara: { arms: 'hold' } }, watch: { mika: { arms: 'hold', wear: 'fever' } } }, beats: [
        { light: 'board', people: { yara: 'sad', mika: 'thinking', bao: 'bored' } }, { light: 'board', mood: 'smile' }] },
      '11-12': { act: 'board', keys: ['phone', 'cold', 'dark', 'doors', 'both'], last: { board: { on: ['light', 'blanket', 'phone', 'fridge', 'doors'], full: true } }, gets: { cold: { luna: { arms: 'hold', wear: 'blanket' } }, dark: { imani: { arms: 'hold', wear: 'torch' } } }, feels: { cold: { luna: 'sad' }, freeze: { luna: 'sad' }, dark: { imani: 'worried' }, stairs: { imani: 'worried' } }, dress: { start: { kai: { arms: 'hold', wear: 'breathe' } } }, given: { Lights: { imani: {} }, Blanket: { luna: { arms: 'hold', wear: 'blanket' } } }, beats: [
        { light: 'kai', people: { kai: 'smile', luna: 'worried', imani: 'worried' } }, { light: 'kai', mood: 'thinking' }, { light: 'luna', mood: 'worried' }, { light: 'imani', mood: 'worried' }, { light: 'board', mood: 'thinking' }] }
    }
  };
  Object.keys(STAGE).forEach(function (id) { Object.keys(STAGE[id]).forEach(function (a) { STAGE[id][a].people = Object.keys(STAGE[id][a].beats[0].people); }); });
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
    return { well: well ? well.well : 'You looked closely before you did anything. And you gave the care that was needed.', tricky: bad < 0 ? '' : past[bad].tricky, tip: bad < 0 ? more : past[bad].tip };
  }

  function mix(list) { for (var i = list.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = list[i]; list[i] = list[j]; list[j] = x; } return list; }
  // ---------------------------------------------------------------
  // THE SKILLS. Every room and age has one main skill and two mini skills. They never change by themselves:
  // Gemini gets this set and makes the story from it. [name, how a doctor shows it]
  // ---------------------------------------------------------------
  var MAIN = {
    'check-up': ['Finding the cause', 'looks closely and asks before deciding what is wrong, and does not guess'],
    treatment: ['Responsibility', 'gives the right care, explains it, and sees it through until the patient can manage'],
    waiting: ['Deciding what comes first', 'sees who or what cannot wait, and does not forget the others']
  };
  var MINI = {
    gentle: ['Being gentle', 'is careful with a sore body and watches the face of the patient'],
    explain: ['Explaining clearly', 'says what will happen in words that this patient understands'],
    asking: ['Asking good questions', 'asks the one question that brings out something new'],
    plan: ['Making a plan', 'agrees on small steps that the patient can really do'],
    unsure: ['Saying when you’re not sure yet', 'says honestly what is not known yet, and how to find out'],
    choice: ['Making safe choices', 'picks the way that is safe, also when another way is quicker or nicer'],
    honest: ['Being honest', 'tells the truth kindly, also when the patient hopes for something else'],
    calming: ['Calming a patient', 'helps somebody who is scared to feel safe enough for the care'],
    kindNo: ['Saying no kindly', 'says no when something would harm, and shows that the wish was heard'],
    again: ['Checking again', 'looks a second time when something does not fit'],
    repair: ['Putting a mistake right', 'says it when something went wrong, and makes it right with the patient'],
    calm: ['Staying calm', 'does one thing at a time when several things happen at once'],
    promise: ['Keeping a promise', 'tells people who wait what happens next, and then does it'],
    notice: ['Noticing changes', 'sees when somebody is getting better or worse'],
    team: ['Working as a team', 'shares what matters with the other people who help'],
    ahead: ['Planning ahead', 'thinks of what will be needed next, and gets it ready']
  };
  var SETS = {
    'check-up': { '6-8': ['gentle', 'explain'], '9-10': ['asking', 'plan'], '11-12': ['unsure', 'choice'] },
    treatment: { '6-8': ['honest', 'calming'], '9-10': ['explain', 'kindNo'], '11-12': ['again', 'repair'] },
    waiting: { '6-8': ['calm', 'promise'], '9-10': ['notice', 'team'], '11-12': ['ahead', 'team'] }
  };
  function skillSet(place, age) { return { main: MAIN[place], mini: SETS[place][age].map(function (k) { return MINI[k]; }) }; }

  // ---------------------------------------------------------------
  // NEW STORIES. The room, its toys, all people and all elements are already drawn. Gemini only writes what happens.
  // ---------------------------------------------------------------
  var MAKE_MS = 20000;
  var HE = ['kai', 'ravi', 'malik', 'finn', 'diego', 'bao', 'tama', 'dad', 'dadBald', 'dadBeard', 'grandpa', 'nurseBen', 'copilot', 'copilotNoah', 'mechanicEli', 'control', 'controlTheo', 'pilotBen', 'steward', 'marshal', 'loader', 'securityJon', 'traveler1', 'traveler5'], ROOM = { 'check-up': 'the check-up room', treatment: 'the ward, where patients have a bed', waiting: 'the waiting room' };
  // What the child can do with the hands. [name, for whom, the job, what it is for]
  var CAN = {
    sling: ['care', 'Put the sling on {P}’s arm.', 'an arm that is hurt but not broken. The doctor puts it in a sling so that it can rest'],
    cast: ['care', 'Put the cast on {P}’s {L}.', 'a broken bone in the {L}, as the X-ray shows. The doctor puts a cast on it so that it can keep still'],
    mask: ['care', 'Help {P} breathe with the mask.', 'somebody who finds it hard to breathe. The doctor puts on a breathing mask and breathes slowly with them'],
    palm: ['care', 'Clean {P}’s hand and put a band-aid on it.', 'a scraped hand with dirt on it. The doctor cleans it, dries it and puts a band-aid on it'],
    measure: ['measure', 'Use all three tools. Fill in your notes.', 'somebody who does not feel well, and nobody knows why yet. The doctor listens to the heart, looks at the eyes and measures the temperature'],
    needs: ['needs', 'Read your notes. Find what {P} needs.', 'somebody who needs three things to feel better. The doctor reads three short notes and finds the right thing for each of them']
  };
  // What Dr. Samira says before the job. Always our own words, so that they fit what the child does next.
  var OWL = {
    sling: 'Here’s the X-ray. The bone isn’t broken, but the arm needs rest. Put the sling on.', cast: 'Here’s the X-ray. The bone is broken, so it has to keep still. Put the cast on.',
    mask: '{P} needs air now. Get the breathing mask first.', palm: '{P}’s hand has dirt on it. Clean it first.', measure: 'Don’t guess! Check {P} with the three tools first.', needs: 'Look at your notes. They tell you what {P} needs right now.'
  };
  var TITLE = { sling: 'Put the sling on', cast: 'Put the cast on' };
  // With these, the doctor first asks what happened, and treats the arm after that
  function asksFirst(can) { return can === 'sling' || can === 'cast'; }
  var FITS = { 'check-up': ['sling', 'measure', 'needs', 'measure', 'needs'], treatment: ['cast', 'mask', 'measure', 'needs', 'needs'], waiting: ['palm', 'mask', 'measure', 'needs', 'needs'] };
  var WORN = { sling: { arms: 'cradle', wear: 'sling' }, cast: { arms: 'cradle', wear: 'cast' }, mask: { arms: 'hold', wear: 'breathe' }, palm: { arms: 'down', wear: 'bandaid' } };
  // A cast can be on every arm and every leg. The words follow the picture.
  var LIMBS = { armLeft: [{ arms: 'cradle' }, { arms: 'cradle', wear: 'cast' }], armRight: [{ arms: 'cradle', wear: 'hurtRight' }, { arms: 'cradle', wear: 'castRight' }], castLegLeft: [{ arms: 'down' }, { arms: 'down', wear: 'castLegLeft' }], castLegRight: [{ arms: 'down' }, { arms: 'down', wear: 'castLegRight' }] };
  function limbOf(leg) { return pickOne(leg ? ['castLegLeft', 'castLegRight'] : ['armLeft', 'armRight']); }
  function partOf(limb) { return /Leg/.test(limb) ? 'leg' : 'arm'; }
  var BEFORE = { sling: { arms: 'cradle' }, cast: { arms: 'cradle' }, palm: { arms: 'down', wear: 'scrape' } };
  var FOUND = { heart: { good: 'The heart sounds good', fast: 'The heart is fast' }, eyes: { good: 'The eyes look good', tired: 'The eyes look tired', red: 'The eyes are red' }, heat: { fine: 'The temperature is fine', high: 'The temperature is high', low: 'The temperature is low' } };
  // Elements that are no help for a patient. Three of them lie between the right ones.
  var OTHER = 'ball,puzzle,kite,yoYo,dice,toyCar,toyTrain,toyRobot,guitar,trumpet,maraca,whistle,megaphone,magicWand,pinwheel,partyHat,pirateHat,skateboard,rollerSkate,basketball,football,bowlingPin,jumpRope,paintbrush,paintPalette,stapler,paperClip,umbrella,map,compass,telescope,camera,magnet,gears,marbles,piggyBank,birdHouse,trowel,toyHammer,cashRegister,key,trafficCone,calendar,musicBox,xylophone'.split(',');

  // Our own stories, for when Gemini has no start. {P} = the patient, {C} = who is with them or waits too. They use the same skills.
  var OWN = {
    'check-up': [
      { can: 'measure', kid: true, title: 'Only at School', says: ['worried', 'My head hurts every day. But only at school.'], c: 'It’s never there on Sundays. That’s strange.', owl: 'Don’t guess! Check {P} with the three tools first.', found: { heart: ['good', 'Is it loud?'], eyes: ['tired', 'That’s bright!'], heat: ['fine', 'Am I too hot?'] }, after: ['thinking', 'So what’s wrong with my head?'],
        truth: '{P} sits at the back of the classroom and has to look very hard to see the board. That makes the head hurt.', ask: '{P}’s eyes are tired, but you don’t know why. What do you do next?', options: [
          ['Ask what {he} does before it hurts', '{P}:thinking|I sit at the back. I have to look very hard to see the board.', 'You asked what happens before the headache. That’s how you found out about the board.'],
          ['Tell {him} that it’s nothing', '{P}:sad|But it does hurt! Every single day.', 'You stopped looking for the reason. {P} still has a headache.', 'When a check doesn’t explain it, ask one more question. The patient often knows something that helps.', 5],
          ['Do all three checks again', '{P}:bored|It’s the same as before, isn’t it?', 'The second check took time. It showed nothing new.', 'When the tools show nothing new, ask about the patient’s day. That can bring you closer.', 3]] },
      { can: 'needs', title: 'Too Much Sun', says: ['worried', 'I was in the sun all day. Now the room is spinning.'], c: 'It started about an hour ago, doctor.', owl: 'Look at your notes. They tell you what {P} needs now.', needs: [['Very thirsty', 'waterJug', 'Good. Small sips of water help.'], ['Much too hot', 'smallFan', 'Good. Now it can get cooler.'], ['Feels weak', 'pillow', 'Good. Lying down is safer now.']], after: ['smile', 'That’s better. The room isn’t spinning anymore.'],
        truth: '{P} drank only one small glass of juice all day and forgot to go into the shade.', ask: 'You want to find out why {P} got dizzy. What do you ask first?', options: [
          ['What did you drink today?', '{P}:surprised|Oh. Only one glass of juice, in the morning.', 'You asked about drinking. Now you both know why the room was spinning.'],
          ['Do you like sunny days?', '{P}:confused|Yes, I love them. Why do you ask?', 'Your question was friendly. But it didn’t tell you why {P} got dizzy.', 'Think about what could be the reason, and then ask about that. One good question is enough.', 3],
          ['Do you want to go home?', '{P}:worried|I don’t know. What if it starts again?', 'You wanted to send {P} home too early. Nobody knew the reason yet.', 'Find the reason before a patient goes home. Then they know what to do next time.', 5]] },
      { can: 'sling', title: 'The Wet Floor', says: ['sad', 'I slipped on a wet floor and fell on my arm.'], c: 'I heard it from the next room!', after: ['thinking', 'Now my arm can rest. But how do I do things with one hand?'],
        truth: '{P} tried to hold on to the door while falling, so the arm was pulled hard. {P} thinks this is embarrassing.', ask: '{P}’s arm hurts a lot, and you don’t know why yet. What do you do?', options: [
          ['Ask {him} to tell you how {he} fell', '{P}:thinking|I held on to the door, and it pulled my arm. That was the worst part.', 'You asked how it happened. Now you know why the arm hurts so much.'],
          ['Say that {he} is fine and can go', '{P}:worried|But why does it hurt so much, then?', '{P} was sent away with a big question. The arm still hurts.', 'When something hurts, look closer. Ask how it happened before the patient goes home.', 5],
          ['Say that {he} should be more careful', '{P}:sad|I didn’t fall on purpose.', 'Your words sounded like blame. {P} didn’t want to tell you more.', 'Ask what happened without blame. Then a patient can tell you everything.', 4]] },
      { can: 'measure', kid: true, title: 'A Fast Heart', says: ['worried', 'My heart is going so fast! Is that bad?'], c: 'We came as quickly as we could.', owl: 'You don’t know that yet. Check {P} with the three tools.', found: { heart: ['fast', 'Boom, boom, boom!'], eyes: ['good', 'I can see a little light!'], heat: ['fine', 'Is that number okay?'] }, after: ['worried', 'It was fast, right? What does that mean?'],
        truth: '{P} was late and ran up all the stairs to the clinic. A heart is fast after running and slows down with rest.', ask: 'You don’t know yet why {P}’s heart is fast. What do you tell {him}?', options: [
          ['“I’m not sure yet. Let’s find out.”', '{P}:smile|Okay. I was late, so I ran up all the stairs.', 'You said that you weren’t sure yet. {P} trusted you and told you about the stairs.'],
          ['“It’s nothing. Don’t worry!”', '{P}:worried|But you didn’t ask me anything.', 'You said it was nothing before you knew. {P} didn’t believe you.', 'Say what you know and what you don’t know yet. Then find it out together.', 4],
          ['“Your heart isn’t working well.”', '{P}:sad|Oh no! Do I have to stay here?', 'You scared {P} with something that you didn’t know.', 'Find the reason first. Until then, tell the patient what you will check next.', 5]] }],
    treatment: [
      { can: 'cast', leg: true, kid: true, title: 'The High Swing', says: ['sad', 'I jumped off the swing. I can’t stand on my leg.'], c: 'I saw {him} jump, but not how {he} landed.', after: ['thinking', 'The cast is hard now. But my classroom is upstairs!'],
        truth: '{P}’s classroom is upstairs, and {P} is worried about being alone downstairs while the class is up there.', ask: '{P} can’t stand on {his} leg. What do you do before you treat it?', options: [
          ['Ask {him} how {he} landed', '{P}:thinking|On one foot, and it turned. Then I heard a crack.', 'You asked how it happened. That told you where to look on the X-ray.'],
          ['Ask {him} to stand up and try', '{P}:sad|Ow! No, I can’t. That made it worse.', 'You asked {P} to stand on a leg that was already hurt. {P} is scared to try anything now.', 'When someone can’t stand, let the leg rest. Ask what happened first.', 6],
          ['Say that it will be fine soon', '{P}:worried|How do you know? You didn’t look at it.', 'You wanted to be kind, but you hadn’t looked at the leg yet. {P} didn’t believe you.', 'Listen first, and then look closely. After that you can say what will help.', 4]] },
      { can: 'cast', kid: true, title: 'The Climbing Wall', says: ['sad', 'I fell off the climbing wall. I can’t move my arm.'], c: 'I saw {him} fall, but not how {he} landed.', after: ['thinking', 'The cast is hard now. How do I look after it at home?'],
        truth: '{P} has a swimming class tomorrow and does not know that a cast must stay dry.', ask: '{P} can’t move {his} arm. What do you do before you treat it?', options: [
          ['Ask {him} how {he} landed', '{P}:thinking|On my hand, with my arm stretched out. Then I heard a crack.', 'You asked how it happened. That told you where to look on the X-ray.'],
          ['Pull the arm to see if it moves', '{P}:sad|Ow! Stop, please! That made it worse.', 'You pulled an arm that was already hurt. {P} is scared of the next touch now.', 'Ask before you touch a sore arm. The patient can tell you where it hurts.', 6],
          ['Say that it’s only a small bump', '{P}:worried|It doesn’t feel small. I can’t move it at all.', 'You said it was small before you looked. {P} felt that nobody believed it.', 'Listen first, and then look closely. An arm that can’t move needs more than a quick look.', 4]] },
      { can: 'measure', kid: true, title: 'The Party Tonight', says: ['sad', 'I feel hot, and my legs are weak.'], c: 'This morning everything was fine.', owl: 'Check {P} with the three tools. Write down what you find.', found: { heart: ['fast', 'It’s beating so fast.'], eyes: ['tired', 'I want to close them.'], heat: ['high', 'I feel hot and cold.'] }, after: ['worried', 'Can I still go to the party tonight?'],
        truth: 'It is the party of {P}’s best friend. {P} promised to bring the music and is scared to let the friend down.', ask: '{P} has a high temperature and wants to go to a party. What do you say?', options: [
          ['“No, not tonight. Your body needs rest.”', '{P}:sad|I really wanted to go. I promised to bring the music.', 'You said no and gave the reason. {P} was sad, but understood it.'],
          ['“Yes, if you want to go that much.”', '{P}:worried|I only walked to the door, and now I’m dizzy.', 'You said yes because {P} wanted it. But {P} was too ill for a party.', 'When something would harm a patient, say no kindly and tell them why.', 5],
          ['“You have to decide that by yourself.”', '{P}:confused|But I don’t know. You’re the doctor.', '{P} needed an answer from you. A patient can’t know what is safe.', 'Tell the patient what is safe and what isn’t. That is the doctor’s job.', 4]] },
      { can: 'needs', title: 'The First Night', says: ['worried', 'I can’t sleep here. It’s cold, and it’s so dark.'], c: 'It’s the first night here.', owl: 'Look at your notes, and get everything ready for the night.', needs: [['Cold feet', 'blanket', 'Good. A warm blanket helps with cold feet.'], ['Too dark', 'lamp', 'Good. A small light makes the night easier.'], ['Dry mouth', 'waterJug', 'Good. Now there’s water next to the bed.']], after: ['thinking', 'Thank you. But what if I need you in the night?'],
        truth: 'The last time {P} was in a clinic, {P} called at night and nobody heard it.', ask: '{P} is worried about being alone at night. What do you do?', options: [
          ['Show {him} the button that calls help', '{P}:smile|One press, and somebody comes? Can I try it?', 'You showed {P} how to call for help. Now {P} can do something when a worry comes.'],
          ['Promise to sit here all night', '{P}:sad|I woke up, and you weren’t here.', 'You promised something that you couldn’t do. {P} woke up alone.', 'Only promise what you can really do. Then a patient can trust you.', 5],
          ['Say that nothing will happen', '{P}:worried|How can you know that?', 'Nobody can know that. {P} was still worried.', 'Give the patient something that really helps, like a way to call you.', 3]] },
      { can: 'mask', title: 'Out of Breath', says: ['worried', 'It’s hard… to breathe… after the stairs.'], c: 'Please hurry, doctor!', owl: '{P} needs air now. Get the mask.', after: ['happy', 'I can talk again! Can I take this off now?'],
        truth: '{P} always gets out of breath on stairs, but never told a doctor, because the others are so fast.', ask: '{P} feels better and wants to take the mask off. What do you do?', options: [
          ['Check {his} breathing first', '{P}:smile|Okay. You listen, and I’ll sit still.', 'You checked before you decided. That kept {P} safe.'],
          ['Let {him} take it off now', '{P}:worried|Oh… it’s getting… hard again.', 'The mask came off too early. {P} couldn’t breathe well again.', 'Feeling better isn’t always enough. Check first, and then decide.', 5],
          ['Say no and walk away', '{P}:cross|But why not? You didn’t tell me.', 'You said no, but not why. {P} was left with a question.', 'A no is easier with a reason. Tell the patient what you are waiting for.', 3]] }],
    waiting: [
      { can: 'palm', kid: true, title: 'Stones on the Path', says: ['sad', 'I fell on the stones outside. My hand stings.'], c: 'I’m waiting too. But you can help {P} first.', owl: '{P}’s hand has dirt on it. Clean it first.', after: ['smile', 'It doesn’t sting so much now.'],
        truth: '{C} said it was okay to wait, but {C}’s ear hurts more and more.', ask: '{C} waited the whole time. What do you do now?', options: [
          ['Thank {C}, and ask what is wrong', '{C}:worried|My ear hurts. At first it was only a little.', 'You remembered {C}, who waited so quietly. That’s how you heard about the ear.'],
          ['Take a little break first', '{C}:sad|It really hurts now. I didn’t want to be a bother.', '{C} was quiet, so you thought it could wait. But it was getting worse.', 'Ask everybody who waits how they are. Quiet people can need you too.', 5],
          ['Talk with {P} a bit longer', '{C}:bored|Did you forget me?', '{P} was already fine. {C} still needed you.', 'When one patient is okay, look who is still waiting. Then tell them that it’s their turn.', 4]] },
      { can: 'needs', title: 'A Long Cough', says: ['worried', 'I can’t stop coughing. Excuse me!'], c: 'I sit right next to {him}.', owl: 'Three people share this room. Look at your notes, and get what {P} needs.', needs: [['Coughs a lot', 'faceMask', 'Good. The mask catches the cough.'], ['Sticky hands', 'soapPump', 'Good. Clean hands help everybody here.'], ['Dry throat', 'waterJug', 'Good. A sip of water helps the throat.']], after: ['smile', 'That’s better. Now I don’t cough on anybody.'],
        truth: '{C} visits a little baby this afternoon and does not want to bring a cough there.', ask: '{C} still sits very close to {P}. What do you do first?', options: [
          ['Find {C} a seat farther away', '{C}:smile|Thank you. I’m visiting a baby later, so I have to be careful.', 'You thought about {C} too. Now everybody can wait safely.'],
          ['Tell {P} to wait outside', '{P}:sad|But it’s cold out there. Did I do something bad?', '{P} is a patient, and patients shouldn’t wait in the cold. It felt like a punishment.', 'Look for a way that is good for both. A bit more space can be enough.', 5],
          ['Leave them where they are', '{C}:worried|What if I start coughing too?', '{C} was worried, and nothing changed.', 'When people share a room, think about everybody in it. Small changes can help.', 3]] },
      { can: 'needs', title: 'The Turned Foot', says: ['sad', 'I turned my foot on the stairs. I can’t stand on it.'], c: 'I was here first. But I’m not in a hurry.', owl: 'Look at your notes. Get what {P} needs right now.', needs: [['Can’t walk', 'wheelchair', 'Good. Now nobody has to walk on a sore foot.'], ['Thick foot', 'icePack', 'Good. Something cold helps a thick foot.'], ['Foot must be up', 'pillow', 'Good. The foot can rest on it.']], after: ['thinking', 'The ice feels good. Whose turn is it now?'],
        truth: '{C} only needs a paper with a signature. {P}’s foot is getting thicker.', ask: '{C} was here first, but {P} can’t walk. How do you decide?', options: [
          ['Ask both of them what they need', '{C}:smile|I only need a paper from you. {P} can go first.', 'You asked both before you decided. Then it was easy to see who couldn’t wait.'],
          ['Take the one who came first', '{P}:worried|Look, my foot is getting thicker.', '{C} came first, but could wait. {P}’s foot got worse.', 'First ask who needs help the most. The clock isn’t the only thing that counts.', 5],
          ['Let the two of them decide', '{C}:confused|We don’t know who should go. You’re the doctor.', 'They couldn’t decide that. Only you know what is urgent.', 'Listen to everybody, and then decide yourself. Tell them why, too.', 3]] },
      { can: 'measure', title: 'Shaky Hands', says: ['worried', 'My hands are shaking, and I don’t know why.'], c: 'I’m next, right? I’ve been here for a while.', owl: 'Check {P} first. Then you’ll know if this can wait.', found: { heart: ['fast', 'Can you hear it?'], eyes: ['tired', 'I got up very early.'], heat: ['fine', 'Do I have to do anything?'] }, after: ['worried', 'I still feel shaky. Is it my turn?'],
        truth: '{P} got up very early and has not eaten anything since yesterday.', ask: '{P} is still shaking, and {C} wants to go next. What do you do?', options: [
          ['Stay with {P}, and tell {C} why', '{C}:smile|I see. {P} needs you more right now.', 'You stayed with the one who couldn’t wait, and you told {C} why. That made waiting easier.'],
          ['Go to {C} for a little while', '{P}:sad|I feel worse. Can somebody help me?', 'You left while {P} was still shaking. {P} got worse.', 'Stay until you know what is wrong. Tell the others how long it will take.', 5],
          ['Tell {C} to stop asking', '{C}:sad|I only wanted to know when it’s my turn.', '{C} asked a normal question. Your answer hurt.', 'Waiting is easier when you know why. Tell people what happens next.', 4]] }]
  };

  var THINGS = { 'check-up': 'an examination couch, a chair, a stethoscope on the wall and a skeleton model', treatment: 'a bed with a blanket, a window with a view of a helicopter, and a table with a bubble bottle', waiting: 'three seats, a fish tank, a front desk with a computer, and a bead toy' };
  var HEADER = 'You write a short, warm story for a children\'s website. The child who plays is the doctor today, in a small friendly clinic. Dr. Samira, a kind owl, is the helper and talks to the child.\nTHE CHILD WHO PLAYS IS ALWAYS THE DOCTOR, NEVER THE PATIENT. Never ask the child to solve school work, and never test what they know about medicine. Every question is about what the doctor does for the people in the room.\n\n';
  var DOCTOR = 'WHAT THE STORY IS ABOUT: the work of a real doctor. Examining, finding out what is wrong, treating, explaining, calming a patient for the care, deciding what is safe, looking after somebody until they can go. Being kind is how the doctor does the job, never the job itself. No quarrels at home, no secrets, no problems with friends that need solving.\n' +
    'IT MUST BE SAFE: everybody gets better. Nothing scary, nobody is in real danger, no blood. Never use the words medicine, drug, needle or injection. Never name an illness, a pill or anything a patient swallows as a cure, and never an amount. Nothing in the story can be copied at home as a cure. Nobody is to blame for being ill or hurt. Never promise something that a doctor cannot know. No religion, politics, brands, film or game characters.\n';
  // The child who plays is the doctor. A story that turns them into the patient is thrown away.
  var PATIENT = /\byou(’re|'re| are) (ill|sick|hurt|a patient|the patient|my patient)\b|\byour (own )?(fever|illness|mom|mum|dad|parents?|teacher)\b/i;
  // What this job is about. Everything else, the safety check too, comes from career-story-base.js, which every job uses.
  var BASE = root.CareerStoryBase.create({
    // One finished story, so Gemini sees how the parts fit together. It never takes over what happens in it
    example: { start: {"title":"The Itchy Neck","facts":"Malik put on a new sweater at breakfast. Its label scratches his neck, and he rubbed it until it was red. He wants to be back at school for lunch.","truth":"The label in his new sweater scratches his neck.","issue":"Malik’s neck itches so much that he can’t sit still.","part":"The cool cloth calms the red skin.","left":"Malik wants to go back to school, but the itch will start again as long as nobody knows where it comes from.","patient":"My neck itches so much. I can’t sit still anymore.","after":"That’s nice and cool. But what if it starts again?","goals":["Find out what makes the neck itch.","Do something about the label, so that it can’t scratch anymore.","Malik goes back to school and knows what to do next time."]},
      rest: {"plan":"The doctor finds out that the label in the new sweater scratches. So the itch comes back as long as the label touches his skin. The doctor makes sure that it can’t touch him anymore. Malik goes back to school and knows what to look for.","q1ask":"Malik’s skin is calm now. How do you find out what made it itch?","q1good1":{"say":"Look closely at the red spot","who":"Malik","mood":"surprised","line":"It’s right under my collar? That’s where the label of my new sweater scratches me!","you":"You looked closely at Malik’s neck. That’s how you both found the scratchy label."},"q1good2":{"say":"Ask what was new this morning","who":"Malik","mood":"thinking","line":"Only my sweater. The label has been scratching me since breakfast.","you":"You asked a good question. It showed Malik where the itch came from."},"q1wrong":{"say":"Cool the skin a bit longer","who":"Malik","mood":"worried","line":"That feels good. But now it’s starting to itch again.","you":"You cooled Malik’s neck again. The itch came back, because you didn’t know the reason yet.","tip":"When a problem comes back, look for what is causing it."},"q1fixAsk":"Malik’s neck itches again. What do you do?","q1fix1":{"say":"Check what touches his neck","who":"Malik","mood":"surprised","line":"Ouch, that’s it! It’s the label in my new sweater.","you":"You checked what touches Malik’s neck, and you found the label."},"q1fix2":{"say":"Ask when the itch started","who":"Malik","mood":"thinking","line":"At breakfast, when I put on my new sweater. The label is so scratchy!","you":"You asked when it began. So Malik remembered the new sweater."},"q2ask":"The label scratches Malik’s neck. What do you do about it?","q2good1":{"say":"Cut the label out carefully","who":"Malik","mood":"happy","line":"I can’t feel it anymore! And I can keep my new sweater on.","you":"You took away what scratched Malik. Now his neck can heal."},"q2good2":{"say":"Put a soft cloth under it","who":"Malik","mood":"smile","line":"That’s soft. Now the label can’t reach my skin.","you":"You put something soft between the label and Malik’s neck, and the itch stopped."},"q2wrong":{"say":"Tell him not to scratch","who":"Malik","mood":"worried","line":"I’m trying! But the label is still there, and it’s all I can think about.","you":"You told Malik not to scratch. That was hard for him, because the label was still there.","tip":"Take away what causes the problem first. Then the rest gets easier."},"q2fixAsk":"Malik still feels the label. What do you do?","q2fix1":{"say":"Take the label out","who":"Malik","mood":"smile","line":"It’s gone! Now I don’t even want to scratch.","you":"You took the label out, and Malik’s neck could rest."},"q2fix2":{"say":"Cover the label with soft tape","who":"Malik","mood":"surprised","line":"Oh, now it’s smooth! It doesn’t scratch at all.","you":"You covered the label, so it couldn’t scratch Malik anymore."},"q3ask":"The itch has stopped, and Malik wants to go to school. What do you do before he goes?","q3good1":{"say":"Look at his neck once more","who":"Malik","mood":"happy","line":"Is it less red? Good! Then I’ll be back in time for lunch.","you":"You checked Malik’s neck again before he left. So you knew that he was fine."},"q3good2":{"say":"Tell him what to check next time","who":"Malik","mood":"proud","line":"First I look at what I’m wearing. I can do that by myself!","you":"You explained what to look for. Now Malik can help himself next time."},"q3wrong":{"say":"Send him off right away","who":"Malik","mood":"confused","line":"Okay, bye! Oh, wait. What do I do if my other sweater scratches too?","you":"You let Malik go quickly, and he still had a question.","tip":"Before someone leaves, ask if they still have a question."},"q3fixAsk":"Malik stops at the door with a question. What do you do?","q3fix1":{"say":"Show him how to find a label","who":"Malik","mood":"smile","line":"There it is! Next time I’ll check before I put it on.","you":"You took a moment to show Malik where a label is. Now he knows it."},"q3fix2":{"say":"Ask what he would try first","who":"Malik","mood":"proud","line":"I’d look for the label first. That’s easy!","you":"You let Malik find the answer by himself, and he was proud."},"more":"When something bothers you, look for what started it."} },
    stake: 'It is about the body, the rest or the care of the patient, and people who wait never take over the story. ',
    who: 'doctor', owl: 'Dr. Samira', names: NAMES, people: 'clinic|doctor|patient|nurse',
    our: 'our patients', here: 'in our clinic', doNext: 'What will you do for the patient?', last: 'before the patient goes', one: 'a patient', One: 'The patient', them: 'this patient',
    act: 'CARE. The reason is known, and the doctor acts on it. The patient begins to do their part.', arePeople: 'PATIENTS ARE PEOPLE, NOT REACTIONS',
    story: 'the story is about patients and the care they need, so a thing never becomes the problem.', life: 'real life that is not about treating anybody',
    waits: ['THE TREATMENT COMES LATER. What hurts has not been treated yet. This step is only about finding out what happened, so nobody treats it or talks as if it were done.\n', 'WHAT HURTS HAS NOT BEEN TREATED YET.\n'],
    alone: function () { return ' From the words alone nobody can tell which one is best, and they are about the same length.'; },
    room: ROOM, things: THINGS, about: about, stranger: stranger, notPlayer: PATIENT,
    start: function (g) { return HEADER + skillText(g.place, g.age) + DOCTOR; }
  });
  var MOST_LETTERS = 160, MOST_TURNS = BASE.MOST_TURNS, LANGUAGE = BASE.LANGUAGE, CLEAR = BASE.CLEAR, FACES = BASE.FACES;
  var clean = BASE.clean, has = BASE.has, faceFor = BASE.faceFor, sameWords = BASE.sameWords, ask = BASE.ask, dull = BASE.dull, storyPrompt = BASE.storyPrompt, checkStep = BASE.checkStep;

  var used = [], newest = [];
  try { used = JSON.parse(root.localStorage.getItem('kidventure-doctor-stories')) || []; } catch (e) { used = []; }
  if (!Array.isArray(used)) used = [];
  function remember(name, can) { used = used.concat(name + '|' + can).slice(-14); try { root.localStorage.setItem('kidventure-doctor-stories', JSON.stringify(used)); } catch (e) { /* private window */ } }
  function lastCan() { return String(used[used.length - 1] || '').split('|')[1]; }

  function they(id) { var he = HE.indexOf(id) >= 0; return { he: he ? 'he' : 'she', his: he ? 'his' : 'her', him: he ? 'him' : 'her', His: he ? 'His' : 'Her' }; }
  function pickOne(list) { return list[Math.floor(Math.random() * list.length)]; }
  // Who is in the story: one patient, and nobody, one or two others. Everybody can be on every seat.
  function newCast(place, onlyKid, many) {
    var kids = mix(root.KidventureKids.list.map(function (k) { return k.id; })), big = mix(root.KidventureKids.adults.map(function (k) { return k.id; })), nurses = big.filter(function (id) { return /^nurse/.test(id); }), family = big.filter(function (id) { return !/^nurse/.test(id); });
    var patient = onlyKid || Math.random() < 0.65 ? kids.pop() : family.pop(), grown = kids.length === 14 ? false : true, others = [];
    var count = place === 'waiting' ? 1 + Math.floor(Math.random() * 2) : many || Math.random() < 0.7 ? 1 : 0;
    // a child comes with a grown-up. In the waiting room anybody can wait. Two people never have the same name.
    while (others.length < count) { var next = place === 'waiting' && others.length ? pickOne([kids, family]).pop() : grown ? kids.pop() : place === 'waiting' && Math.random() < 0.5 ? kids.pop() : (Math.random() < 0.75 ? family : nurses).pop(); if ([patient].concat(others).every(function (id) { return NAMES[id] !== NAMES[next]; })) others.push(next); }
    return [patient].concat(others);
  }
  function seats(place, cast) {
    var spots = { 'check-up': ['couch', 'chair'], treatment: ['bed', 'visitor'], waiting: mix(['sofa-1', 'sofa-2', 'sofa-3']) }[place];
    return cast.map(function (who, i) { return { who: who, spot: spots[i], mood: i ? 'thinking' : 'worried', arms: i ? 'down' : 'hold' }; }).concat({ who: 'teacher', spot: 'teacher', mood: 'thinking' });
  }

  // From a start (ours or Gemini's) to a story that the game can play. It has the same form as a ready story.
  function toPart(s, place, age, cast) {
    var P = cast[0], C = cast[1], w = they(P), can = CAN[s.can], F = root.CareerProps || {}, ask1 = asksFirst(s.can), limb = s.can === 'cast' ? s.limb || limbOf(s.leg) : '';
    function fill(t) { return String(t).replace(/\{(P|C|L|he|his|him|His)\}/g, function (x, k) { return k === 'L' ? partOf(limb) : k === 'P' ? NAMES[P] : k === 'C' ? NAMES[C] || 'somebody' : w[k]; }); }
    function line(t) { var cut = t.indexOf('|'), a = t.slice(0, cut).split(':'); return (a[0] === '{C}' ? C : P) + ':' + a[1] + '|' + fill(t.slice(cut + 1)); }
    var start = s.said ? s.said.concat([['teacher', 'smile', ask1 ? 'Don’t treat {P} yet. First find out what happened.' : OWL[s.can]]]) : [['teacher', 'smile', '{P} needs your help today. Tap {P}!'], [P, s.says[0], s.says[1]]].concat(C && s.c ? [[C, place === 'waiting' ? 'thinking' : 'worried', s.c]] : []).concat([['teacher', 'smile', ask1 ? 'Don’t treat {P} yet. First find out what happened.' : s.owl || OWL[s.can]]]);
    var task = { type: can[0], place: place, who: P, kid: P, name: NAMES[P], His: w.His, title: s.title, limb: limb };
    if (can[0] === 'care') { task.care = s.can; task.hello = 'What comes first, doctor?'; if (age === '6-8') task.hello = { sling: 'Tap the cloth. It goes under the sore arm.', cast: 'Tap the soft wrap. It goes on first.', mask: 'Tap the mask. It goes over the nose and mouth.', palm: 'Tap the water. It cleans the hand.' }[s.can]; }
    if (can[0] === 'measure') {
      task.hello = 'Pick a tool, and we’ll see what it tells us.'; task.first = s.found.heat[0] === 'high' ? 'sad' : 'worried'; task.hot = s.found.heat[0] === 'high'; task.T = {};
      [['heart', 'Heart', 'Stethoscope'], ['eyes', 'Eyes', 'Light'], ['heat', 'Temperature', 'Thermometer']].forEach(function (k) { var f = s.found[k[0]], good = /good|fine/.test(f[0]); task.T[k[0]] = [k[1], f[0].charAt(0).toUpperCase() + f[0].slice(1), fill(f[1]), good ? 'smile' : k[0] === 'heat' ? 'sad' : 'worried', 'Note: ' + FOUND[k[0]][f[0]] + '.', good ? 'smile' : 'thinking', k[2]]; });
      task.result = ''; s.did = 'The doctor checked ' + NAMES[P] + '. ' + ['heart', 'eyes', 'heat'].map(function (k) { return FOUND[k][s.found[k][0]] + '.'; }).join(' ');
    }
    if (can[0] === 'needs') {
      var right = s.needs.map(function (n, i) { return { id: n[1], name: label(n[1]), note: i, say: n[2] }; }), wrong = mix(OTHER.filter(function (id) { return F[id] && right.every(function (r) { return r.id !== id; }); })).slice(0, 3);
      task.hello = 'Read your notes. What does ' + NAMES[P] + ' need?'; task.notes = s.needs.map(function (n) { return n[0]; });
      task.cards = mix(right.concat(wrong.map(function (id, i) { return { id: id, name: label(id), say: ['That doesn’t help with anything in your notes. Read them again.', 'Maybe later. What does ' + NAMES[P] + ' need right now?', 'Look at your notes. Which line does that help with?'][i] }; })));
      s.did = 'The doctor got the right things: ' + s.needs.map(function (n) { return label(n[1]) + ' (' + n[0] + ')'; }).join(', ') + '.';
    }
    if (can[0] === 'care') s.did = fill({ sling: '{P}’s arm is in a sling now. It rests, and it is still a little sore.', cast: '{P}’s {L} is in a cast now. It keeps still and needs weeks to heal.', mask: '{P} breathes with the mask now, and breathing is easy again.', palm: '{P}’s hand is clean, and it has a band-aid on it now.' }[s.can]);
    function label(id) { var l = F[id][2]; return l.charAt(0).toUpperCase() + l.slice(1); }
    var moods = {}; cast.forEach(function (id, i) { moods[id] = i ? 'thinking' : s.can === 'measure' || !s.says ? 'worried' : s.says[0]; });
    var dress = { start: {}, q1: {}, job: {} }; if (BEFORE[s.can]) dress.start[P] = limb ? LIMBS[limb][0] : BEFORE[s.can]; if (task.hot) dress.start[P] = { arms: 'hold', wear: 'fever' }; if (WORN[s.can]) dress[ask1 ? 'job' : 'q1'][P] = limb ? LIMBS[limb][1] : WORN[s.can];
    var pics = { sling: ['slingCloth', 'xRay'], cast: partOf(limb) === 'leg' ? ['crutches', 'brokenBoneXRay'] : ['armCast', 'xRay'], mask: ['breathingMask', 'breathingMachine'], palm: ['plaster', 'cottonBalls'], measure: ['stethoscope', 'thermometer'], needs: ['form', 'bodyChart'] }[s.can];
    var lines = start.map(function (l) { return [l[0], fill(l[2]), l[1]]; }), set = skillSet(place, age);
    return {
      title: s.title, main: s.issue ? fill(s.issue) : '', left: s.left ? fill(s.left) : '', truth: fill(s.truth), facts: fill(s.facts || lines.filter(function (l) { return l[0] !== 'teacher'; }).map(function (l) { return NAMES[l[0]] + ' says: ' + l[1]; }).join(' ')), did: s.did, goals: s.goals || ['Find out what is really going on with ' + NAMES[P] + '.', 'Give the care that fits.', 'Think about what happens after today.'], cast: cast, own: s.options ? 'q1' : '', askFirst: ask1,
      words: { start: lines, job: fill(can[1]), after: [P + ':' + s.after[0] + '|' + fill(s.after[1])], first: 'q1', acts: ask1 ? { job: { title: TITLE[s.can], job: fill(can[1]), owl: fill(OWL[s.can]), after: P + ':' + s.after[0] + '|' + fill(s.after[1]), task: task } } : {}, close: 'teacher:smile|Let’s look at what you did.', more: 'Ask one more question before you decide. It helps outside the clinic too.',
        q: { q1: { ask: s.ask ? fill(s.ask) : '', options: (s.options || []).map(function (o) { var c = { say: fill(o[0]), then: [line(o[1])], next: 'ai' }; if (o[3]) { c.tricky = fill(o[2]); c.tip = fill(o[3]); c.hurt = o[4]; } else { c.well = fill(o[2]); c.helped = 4; } return c; }) } } },
      stage: { act: 'task', task: task, keys: [], dress: dress, people: cast, beats: lines.map(function (l, i) { return { light: l[0] === 'teacher' ? (i ? 'case' : P) : l[0], mood: l[2], people: i ? undefined : moods }; }) },
      scene: { patient: P, name: NAMES[P], cast: seats(place, cast).map(function (p) { return Object.assign(p, dress.start[p.who]); }), pics: pics }, skills: set
    };
  }
  // Our own start, made the same way as the ones from Gemini
  // Our own start, in the form of a start by Gemini, so the rest can be written for it too
  function begunBy(made, prompt, age) {
    var said = made.words.start.filter(function (l) { return NAMES[l[0]]; }).map(function (l) { return l[1].replace(/^This is [^.]*\. (I[’']m [^.]*\. )?/, ''); }), open = (String(((made.words.q || {}).q1 || {}).ask || '').match(/[^.!?]+[.!]/g) || []).join('').trim();
    return { prompt: prompt, age: age, cast: made.cast, waits: Boolean(made.askFirst), data: { did: made.did, title: made.title, facts: made.facts, truth: made.truth, issue: said.join(' '), left: open || 'What is still open is the reason behind it, and what is good from now on.', start: made.words.start.map(function (l) { return (NAMES[l[0]] || 'The owl') + ': ' + l[1]; }), after: made.words.after[0].split('|')[1] } };
  }
  function ownStart(place, age) {
    var fresh = OWN[place].filter(function (s) { return used.every(function (u) { return u.split('|')[0] !== s.title; }); });
    if (!fresh.length) fresh = OWN[place].slice().sort(function (a, b) { return used.map(function (u) { return u.split('|')[0]; }).lastIndexOf(a.title) - used.map(function (u) { return u.split('|')[0]; }).lastIndexOf(b.title); }).slice(0, 2);
    var other = fresh.filter(function (s) { return s.can !== lastCan(); }), s = Object.assign({}, pickOne(other.length ? other : fresh));
    remember(s.title, s.can);
    var made = toPart(s, place, age, newCast(place, s.kid)); made.begun = begunBy(made, startPrompt(place, age, { can: s.can, limb: s.limb || (s.can === 'cast' ? limbOf(s.leg) : ''), cast: made.cast }), age); return made;
  }

  // ---------------------------------------------------------------
  // WHAT WE TELL GEMINI
  // ---------------------------------------------------------------
  function skillText(place, age) { var s = skillSet(place, age); return 'THE SKILLS OF THIS STORY. They are fixed, and the whole story exists to practise them.\nMain skill: ' + s.main[0] + '. The doctor ' + s.main[1] + '.\nMini skill 1: ' + s.mini[0][0] + '. The doctor ' + s.mini[0][1] + '.\nMini skill 2: ' + s.mini[1][0] + '. The doctor ' + s.mini[1][1] + '.\nNever name a skill in the story.\n'; }
  function about(id) { var k = root.KidventureKids.list.concat(root.KidventureKids.adults).filter(function (x) { return x.id === id; })[0]; return NAMES[id] + ' (' + they(id).he + ', ' + (root.KidventureKids.list.indexOf(k) >= 0 ? 'a child' : 'a grown-up') + ')'; }
  // Where the trouble of a new story is, so that not every story is about the same thing. It never comes twice in a row
  var AREAS = ['the tummy', 'the throat', 'one ear', 'the head', 'the nose', 'the skin', 'the back', 'the feet', 'the eyes', 'the mouth or the teeth', 'sleeping at night', 'being tired all day', 'being thirsty or hot', 'being cold'], area = '';
  function newPlot(place) {
    var can = pickOne(FITS[place].filter(function (c) { return c !== lastCan(); }));
    area = /measure|needs/.test(can) ? pickOne(AREAS.filter(function (a) { return a !== area; })) : '';
    return { can: can, area: area, limb: can === 'cast' ? limbOf(Math.random() < 0.5) : '', cast: newCast(place, false) };
  }
  function helpful() { var F = root.CareerProps || {}; return Object.keys(F).filter(function (id) { return !F[id][4] && OTHER.indexOf(id) < 0 && !/toy|injection|medicine|syrup|pill|tweezers|scissors|knife|puppy|kitten|rabbit|hamster|parrot|turtle|pet|bone|leash|toolbox|cape|pirate|ambulance|frontDesk|waitingSeats/i.test(id); }); }
  function startPrompt(place, age, plot) {
    var P = NAMES[plot.cast[0]], most = { '6-8': 10, '9-10': 15, '11-12': 20 }[age], can = CAN[plot.can], part = partOf(plot.limb);
    return BASE.seenFirst(HEADER + 'WRITE THE START OF A NEW STORY.\n\n' + skillText(place, age) + DOCTOR +
      '\nMake up any problem that a doctor can have in ' + ROOM[place] + ', as long as the child needs these three skills to solve it. ' + (place === 'waiting' ? 'More people need something here, and the doctor cannot do everything at once. ' : '') + 'Choose what is wrong, how it began, and what matters to the patient today. It is a small, everyday thing that children know. The simpler the story, the better.\n' + (plot.area ? 'THIS TIME IT IS ABOUT: ' + plot.area + '. Everything that is wrong has to do with that.\n' : '') +
      (used.length ? 'STORIES THAT WERE PLAYED ALREADY: ' + used.map(function (u) { return u.split('|')[0]; }).concat(newest).slice(-16).join(' / ') + '. This one must be a really different story: another problem, another reason, another question behind it.\n' : '') +
      '\nWHO IS IN THE STORY: the patient ' + about(plot.cast[0]) + (plot.cast.length > 1 ? ', and ' + plot.cast.slice(1).map(about).join(' and ') + (place === 'waiting' ? ', who wait in the same room' : ', who came along') : '') + '. And Dr. Samira. No other names, and nobody else comes in.\n' +
      (asksFirst(plot.can) ? 'AFTER THE START THE DOCTOR ASKS ' + P + ' WHAT HAPPENED. So the start only tells what hurts, and leaves it open how it happened.\nLATER THE CHILD DOES THIS WITH THE HANDS: "' : 'RIGHT AFTER THE START THE CHILD DOES THIS WITH THE HANDS: "') + can[1].replace('{P}', P).replace('{L}', part) + '" It is for ' + can[2].replace('{L}', part) + '. ' + (plot.limb ? 'Only the ' + part + ' is hurt. Never say if it is the left or the right one.' : '') + ' It must be exactly the right thing for this patient, and what the people say must lead to it. Dr. Samira explains it herself with these words: ' + JSON.stringify(OWL[plot.can].replace('{P}', P)) + '\n' +
      '\nFILL IN THESE FIELDS IN THIS ORDER. Each one follows from the ones before it, and they never disagree.\n' +
      'title: 2 to 4 words.\n' +
      'facts: 2 or 3 sentences for yourself. What really happened: what is wrong, how it began, and what each person wants today. There is one cause behind it all, and it could really happen. The doctor finds this step by step.\n' +
      'truth: that one cause, in one sentence. It is a small, human reason that nobody has said yet. It changes what the doctor should do, and the child can find it out by using the main skill.\n' +
      'key: the one word from "truth" that gives the reason away. In the example below it is "label". Nobody says this word before, and no field above tells what somebody thinks, believes or is afraid of.\n' +
      'issue: the problem as everyone in the room can see it, in one plain sentence of ' + most + ' words at most. A child who hears only this sentence can say what the problem is and who needs help. It does not tell the cause.\n' + BASE.LEFT +
      'patient: what ' + P + ' says to the doctor first. It says the issue in ' + P + '\'s own words, so that a child knows at once what is wrong.\npatientMood: one of worried, sad, thinking, bored, confused. Someone with a problem never smiles.\n' +
      (plot.cast.length > 1 ? 'other: what ' + NAMES[plot.cast[1]] + ' says then. What they see now, or a worry or a wish because of the same problem. They do not know what it comes from, and they do not say what happened before it' + (place === 'waiting' ? ', or something small that ' + NAMES[plot.cast[1]] + ' waits for' : '') + '.\n' : '') +
      (plot.can === 'measure' ? 'found: what the three tools show. It fits the facts. heart is good or fast. eyes is good, tired or red. heat is fine, high or low. says = what ' + P + ' says during that check, 7 words at most.\n' : '') +
      (plot.can === 'needs' ? 'needs: 3 things that ' + P + ' needs right now. note = the need, as a doctor writes it down, 3 words and 15 letters at most. item = the one thing from LIST that clearly helps with it, and three different things. Copy its name exactly. When a thing is not in LIST, choose another need. says = Dr. Samira says why it helps, 9 words at most.\nLIST: ' + helpful().join(', ') + '\n' : '') +
      'after: what ' + P + ' says when the job is done. It shows that "part" is over and leads to "left". ' + (plot.can === 'measure' ? 'The three tools only find something out, so nothing feels better because of them: the line says what is known now.' : '') + ' It mentions nothing that was not said in the start.\nafterMood: smile, thinking, worried or surprised.\n' +
      'goals: 3 short steps towards "left" that the doctor should reach after the work with the hands. None of them does that work again. In order: what gets found out about it, what gets decided or done about it, and what shows that it is solved. After each one the story is in a new place. The first needs the main skill, the others need the mini skills.\n' +
      BASE.EXAMPLE + '\n' + BASE.WHOLE + CLEAR + 'LANGUAGE: ' + LANGUAGE[age] + '\nEach line is at most ' + most + ' words, and the line of one person never repeats what somebody else said. No emojis. No exclamation marks unless someone is really excited. Nobody has to say "doctor" to the player: they say "you".\n' +
      '\nReturn only JSON in this form:\n{"title":"","facts":"","truth":"","key":"","issue":"","part":"","left":"","patient":"","patientMood":"",' + (plot.cast.length > 1 ? '"other":"",' : '') + (plot.can === 'measure' ? '"found":{"heart":{"is":"","says":""},"eyes":{"is":"","says":""},"heat":{"is":"","says":""}},' : '') + (plot.can === 'needs' ? '"needs":[{"note":"","item":"","says":""},{"note":"","item":"","says":""},{"note":"","item":"","says":""}],' : '') + '"after":"","afterMood":"","goals":["","",""]}');
  }
  function stranger(text, cast) { return Object.keys(NAMES).some(function (id) { return cast.every(function (c) { return NAMES[c] !== NAMES[id]; }) && !/^(Mom|Dad|Grandma|Grandpa|Nurse)$/.test(NAMES[id]) && new RegExp('\\b' + NAMES[id] + '\\b').test(text); }); }
  // The words name the other limb, or a side that the picture doesn't show
  function againstPicture(t, part) { return (part === 'leg' ? /\b(arm|elbow|wrist)\b/i : /\b(leg|knee|ankle)\b/i).test(t) || /\b(left|right) (arm|elbow|wrist|hand|leg|knee|ankle|foot)\b/i.test(t); }
  // Gemini sometimes writes "socks" for "sock": the nearest name in the list counts
  function near(id, list) {
    function plain(x) { return String(x || '').toLowerCase().replace(/[^a-z]/g, '').replace(/s$/, ''); }
    return list.indexOf(id) >= 0 ? id : list.filter(function (x) { return plain(x) === plain(id); })[0] || id;
  }
  // The three tools make nothing better, and nobody speaks about themselves by name
  // The part of the body which the child takes care of with the hands is the one that hurts
  var BODY = { hand: /\b(hands?|fingers?|palms?|thumbs?|fists?)\b/i, arm: /\b(arms?|elbows?|wrists?)\b/i, leg: /\b(legs?|knees?|ankles?|shins?)\b/i, foot: /\b(foot|feet|toes?|heels?)\b/i };
  function otherPart(d, plot) {
    var job = String(CAN[plot.can].job || '').replace(/with (the|your) hands?/i, ''), part = Object.keys(BODY).filter(function (k) { return BODY[k].test(job); })[0], said = [d.patient, d.issue].join(' ');
    return part && !BODY[part].test(said) && Object.keys(BODY).some(function (k) { return k !== part && BODY[k].test(said); }) ? 'The child takes care of the ' + part + ' in the picture, so it is the ' + part + ' that hurts, and nothing else.' : '';
  }
  function untrue(d, plot) {
    if (otherPart(d, plot)) return otherPart(d, plot);
    if (plot.can === 'measure' && /\b(feels?|is|are|am|warm\w*|clean|cool\w*)\b[^.?!]*\b(better|good|nice|clean|warm|cool|cozy|soft)\b|\bhelp(s|ed)\b/i.test(String(d.after))) return 'In "after", nothing feels better yet: the three tools only found something out. The line says what is known now and what is still wrong.';
    return plot.cast.slice(0, 2).some(function (id, i) { return new RegExp('\\b' + NAMES[id] + '\\b').test(String((i ? d.other : d.patient) || '')); }) && !/^(Mom|Dad|Grandma|Grandpa|Nurse)$/.test(NAMES[plot.cast[1]] || '') ? 'Somebody speaks about themselves by name. People say "I" and "my".' : '';
  }
  // What a second try has to do better
  function faulty(d, plot) {
    if (d && untrue(d, plot)) return untrue(d, plot);
    var ok = helpful(), wrong = plot.can === 'needs' ? (Array.isArray(d && d.needs) ? d.needs : []).map(function (n) { return String((n || {}).item || ''); }).filter(function (x) { return ok.indexOf(near(x, ok)) < 0; }) : [];
    return wrong.length ? 'These are not in LIST: ' + wrong.join(', ') + '. Take other things that are in LIST.' : 'A field was missing, too long, or named somebody who is not in the story.';
  }
  // Gives back a story that can be played, or null
  function checkStart(d, place, age, plot) {
    if (!d || typeof d !== 'object') return null;
    var F = root.CareerProps || {}, long = age === '6-8' ? 110 : 170, s = { can: plot.can, limb: plot.limb, title: clean(d.title, 40).replace(/[."“”]/g, ''), facts: clean(d.facts, 500), truth: clean(d.truth, 240), left: clean(d.left, 220), issue: clean(d.issue, 190), goals: (Array.isArray(d.goals) ? d.goals : []).map(function (g) { return clean(g, 160); }).filter(Boolean).slice(0, 3) }, bad = false;
    function say(x, most) { var t = clean(x, most || long).replace(/^["“”']+|["“”']+$/g, ''); if (!t || /…$/.test(t) || /[{}]/.test(t) || stranger(t, plot.cast) || (plot.limb && againstPicture(t, partOf(plot.limb)))) bad = true; return t; }
    function one(x, list, or) { x = String(x || '').toLowerCase().trim(); return list.indexOf(x) >= 0 ? x : or; }
    var hurt = say(d.patient), start = [['teacher', 'smile', NAMES[plot.cast[0]] + ' needs your help today. Tap ' + NAMES[plot.cast[0]] + '!'], [plot.cast[0], one(d.patientMood, ['worried', 'sad', 'thinking', 'bored', 'confused'], 'worried'), hurt]];
    if (plot.cast.length > 1) { var o = say(d.other); start.push([plot.cast[1], faceFor(o, 'thinking'), o]); }
    s.said = start;
    s.after = [one(d.afterMood, ['smile', 'thinking', 'worried', 'surprised', 'happy'], 'thinking'), say(d.after)];
    if (plot.can === 'measure') { s.found = {}; Object.keys(FOUND).forEach(function (k) { var f = (d.found || {})[k] || {}, is = one(f.is, Object.keys(FOUND[k]), ''); if (!is) bad = true; s.found[k] = [is, say(f.says, 70)]; }); }
    if (plot.can === 'needs') {
      var ok = helpful(), seen = {}; s.needs = (Array.isArray(d.needs) ? d.needs : []).slice(0, 3).map(function (n) { n = Object.assign({}, n); n.item = near(n.item, ok); var note = clean(n.note, 40).replace(/[.!]$/, ''); if (!note || note.length > 18 || ok.indexOf(n.item) < 0 || seen[n.item]) bad = true; seen[n.item] = true; return [note, n.item, say(n.says, 90)]; });
      if (s.needs.length < 3) bad = true;
    }
    if (plot.limb && againstPicture(s.issue, partOf(plot.limb))) bad = true;
    if (untrue(d, plot)) bad = true;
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
    var o = options, T = root.DoctorScenes, scene = null, game = null, alive = true, ear = null, age = /^(9-10|11-12)$/.test(o.age) ? o.age : '6-8';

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
        return '<div class="story-owl' + (l.who === 'teacher' ? '' : ' is-child') + '">' + (l.who === 'teacher' ? whole(l.mood) : child(l.who, l.mood)) + '<div class="story-bubble"><b>' + (NAMES[l.who] || 'Dr. Samira') + '</b>' + l.words.map(function (w) { return '<p>' + safe(w) + '</p>'; }).join('') + '</div></div>';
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
      frame('Back to Jobs', 'select', '<h1>This is the clinic.</h1><p>Three rooms are waiting for you.</p><button type="button" class="button button-yellow button-large" data-open>Open the doors</button>', true);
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
        '<div class="story-hello">' + whole('happy') + '<div><h1>Where should we start?</h1><p>You are the doctor today! I’m Dr. Samira, your helper. Pick a room.</p></div></div>' +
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
      var people = card(p.id, part(p.id, age) ? age : '6-8')[1].map(function (c) { return { who: c[0], spot: c[1], mood: 'smile', arms: 'down' }; }).reverse().concat({ who: 'teacher', spot: 'teacher', mood: 'smile' });
      var div = document.createElement('div'); div.innerHTML = T.svg(p.id, { plan: { people: people, props: [], remove: [] }, age: part(p.id, age) ? age : '6-8' });
      div.querySelectorAll('.scene-tag').forEach(function (t) { t.remove(); });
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
        onSay: function (words, mood, who, more) {
          var list = [{ who: who, mood: mood, words: [words] }].concat((more || []).map(function (l) { return { who: l[0], mood: l[2], words: [l[1]] }; }));
          if (me.phase === 'watch') return; if (me.busy && !me.inside) return; // nothing to tap there
          if (me.phase === 'act') { hush(); me.line = list; show(); return; }
          if ($('[data-back]')) { $('.story-talk').outerHTML = talk(list); return; }
          hush();
          $('.story-side').innerHTML = talk(list) + '<button type="button" class="button button-yellow" data-back>Back to the room</button>';
          $('[data-back]').onclick = function () { scene.back(); show(); };
        }
      });
      if (again) scene.act(P(me).stage.act, P(me).stage.task); else if (!made || made.title) show(); // while a story is being written, create() shows it
    
    }

    // Some patients are asked first, before the doctor treats them
    function askFirst(me) {
      me.phase = 'story'; scene.close('case'); inTime(me);
      if (me.made.own) { me.now = { list: [] }; enterStep(me, [me.made.words.start[1][0] + ':' + me.made.words.start[1][2] + '|' + me.made.words.start[1][1]], 'q1', 'thinking'); } else { me.now = { ask: '', options: [] }; onward(me); }
    }
    // The child is done with the activity. What they did there decides how the story starts.
    function begin(me) {
      var p = P(me), line = p.words.after[Math.max(0, p.stage.keys.indexOf(me.result.key))];
      hush(); me.phase = 'story'; inTime(me);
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
    function startJob(me, id) { hush(); me.phase = 'act'; me.job = id; me.result = null; root.scrollTo({ top: 0, behavior: 'instant' }); scene.act('task', P(me).words.acts[id].task || { type: P(me).words.acts[id].type }); if (me.made) { me.handsOn = true; ahead(me); } }
    function endJob(me) { var id = me.job; hush(); me.did[id] = true; me.phase = 'story'; scene.close('task'); enterStep(me, [P(me).words.acts[id].after], id, 'smile'); root.scrollTo({ top: 0, behavior: 'instant' }); }
    function enterStep(me, lines, next, owl) {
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
      me.now = { next: next === 'ai' || (Boolean(me.made) && next === 'job'), list: list, job: job ? next : '', ask: q ? q.ask : '', options: q ? mix(q.options.slice()) : [], done: !q && next !== 'ai' && !(me.made && next === 'job') };
      me.page = 0; me.problem = '';
      // The next question is about somebody else: first Next, and then that person speaks
      var lead = q && !job && (p.words.lead || {})[next], one = lead && spoken([lead])[0];
      if (one && (one.who === 'teacher' || !list.some(function (l) { return l.who === one.who; }))) { me.now.lead = one; me.now.view = (p.words.view || {})[next]; }
      if (me.now.done) finish(me, spoken([p.words.close]));
      scene.change(me.now.done && p.stage.last ? { people: all, things: p.stage.last } : { people: all }); // at the end the room can change too: the power is back
      show();
    }
    function finish(me, last) { var p = P(me); me.now.done = true; me.now.list = me.now.list.concat(last); me.now.back = lookBack(me.past, p.words.more); }
    function answer(c, typed) {
      var me = game; hush(); quiet(); me.past.push(c);
      me.log.push({ question: me.now.ask, choice: c.say, typed: Boolean(typed), ready: true, kind: c.tricky ? 'mistake' : 'helps', reply: spoken(c.then).map(function (l) { return (NAMES[l.who] || 'Dr. Samira') + ' said: ' + l.words.join(' '); }).join(' ') });
      if (root.CareerSounds && /mistake|unkind/.test(c.tricky ? 'mistake' : '')) root.CareerSounds.play('oops'); // this answer didn't help
      var next = c.next;
      if (next === 'next') { Object.assign(me.dress, (P(me).stage.gets || {})[me.plan.shift()]); next = me.plan[0]; } // this problem is solved, and what they got stays on
      enterStep(me, c.then, next, c.tricky ? (c.hurt >= 5 ? 'worried' : 'thinking') : 'smile');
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
    function show() {
      var me = game, side = $('.story-side'); if (!me || !side) return;
      side.classList.remove('can-hover');
      if (me.busy) { busy(me, side); return; }
      if (me.stuck) { stuck(me, side); return; }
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
      box.querySelectorAll('[data-choice]').forEach(function (b) { b.onclick = function () { var c = s.options[+b.getAttribute('data-choice')]; if (c.then) answer(c); else idea(me, c.say, false); }; });
      ideaWorks(me, function (text) { idea(me, text, true); });
      if ($('[data-end]')) $('[data-end]').onclick = endNow;
      if ($('[data-read]')) $('[data-read]').onclick = function () { say(read(s.list).concat(s.ask, s.options.map(function (c) { return c.say; }))); };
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
        if (me.made && !me.made.own && !me.ahead) ahead(me); // the first question is written while the child is working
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

    // The activity: the picture is live, and the job stays next to it until the child is done
    function activity(me, side) {
      var line = me.line, words = P(me).words, job = me.job ? words.acts[me.job].job : words.job;
      side.innerHTML = talk(line) + '<div class="story-job doctor-job"><b>Your job</b><h1>' + job + '</h1></div><button type="button" class="button button-yellow" data-done="' + (me.result ? me.result.sad ? 'sad' : safe(me.result.key) : '') + '"' + (me.result ? '' : ' aria-disabled="true"') + '>I’m done</button>' +
        tools((root.speechSynthesis ? READ : '') + (me.job ? '' : '<button type="button" class="button button-white button-small" data-again>Show me again</button>'));
      $('[data-done]').onclick = function () { if (me.result) { if (me.job) endJob(me); else begin(me); } else scene.help(); }; // too early: say what is missing
      if ($('[data-again]')) $('[data-again]').onclick = function () { hush(); me.phase = 'show'; me.shown = 0; me.lit = -1; root.scrollTo({ top: 0, behavior: 'instant' }); show(); };
      if ($('[data-read]')) $('[data-read]').onclick = function () { say(read(line).concat(job)); };
    }

    // The main skill and the two mini skills that this room practises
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
      return { ready: true, cast: p.stage.people, words: { start: p.words.start, after: [], job: p.words.job }, facts: p.words.start.filter(function (l) { return l[0] !== 'teacher'; }).map(function (l) { return NAMES[l[0]] + ' says: ' + l[1]; }).join(' ') || p.words.job, did: [p.words.job].concat(done).join(' '),
        truth: 'These are the questions of this story, in order. What they say about the patients is true: ' + main.map(function (k) { return p.words.q[k].ask; }).join(' '), goals: ['Find out what each patient needs.', 'Give the care that fits.', 'Think about what happens after today.'] };
    }
    function tale(me) { return { age: age, place: me.place, info: info(me), log: me.log, known: me.known, now: me.now || { ask: '' }, offers: me.now && !me.now.free ? me.now.options : [], offered: me.offered }; }
    // The whole story is written while the child looks at the start and does the work with the hands
    function writeRest(me) { if (me.writing || !me.made || !me.made.begun || o.noAI) return; var mine = me.writing = BASE.writeWhole(me.made.begun).then(function (w) { if (me.writing === mine) me.whole = w; return w; }); }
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
          if (step && again && step.kind === 'unkind' && step.who === 'teacher') weak = 'After something unkind, the person it touches speaks, not Dr. Samira.';
          if (weak) return one(false, weak, step);
          return { step: step || first || null, why: r.ok ? '' : String(r.error || '') };
        });
      }
      return one(true);
    }
    // While we wait: Dr. Samira thinks, and three dots move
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
        me.log.push({ question: me.now.ask, choice: text, typed: typed, kind: s.kind, reply: (NAMES[s.who] || 'Dr. Samira') + ' said: ' + s.says });
        if (root.CareerSounds && /mistake|unkind/.test(s.kind)) root.CareerSounds.play('oops'); // this answer didn't help
        if (tooMean(me)) { takeOver(me, s); return; }
        if (waitsForJob(me) && (s.kind !== 'mistake' && s.kind !== 'unkind' || me.log.filter(function (l) { return !l.off; }).length > 3)) { if (s.fact) me.known.push(s.fact); toJob(me, { who: s.who, mood: s.mood, words: [s.says] }); return; }
        if (last) finishAI(me, s); else goOn(me, s);
      });
    }
    // Now the doctor knows enough: the treatment comes, with the hands
    function waitsForJob(me) { return Boolean(me.made && me.made.askFirst && !me.did.job); }
    function toJob(me, line) {
      var job = me.made.words.acts.job, all = { teacher: { mood: 'smile' } }; me.page = 0; me.problem = ''; me.draft = '';
      me.now = { list: (line.who === 'teacher' ? [] : [line]).concat({ who: 'teacher', mood: 'smile', words: [job.owl] }), job: 'job', ask: '', options: [], done: false };
      if (line.who !== 'teacher') all[line.who] = Object.assign({ mood: line.mood }, me.dress[line.who]);
      scene.change({ people: all }); show();
    }
    // Three times in a row unkind or dangerous to somebody: then Dr. Samira looks after the patient, and the story ends.
    // An honest mistake does not count, and a silly answer that has nothing to do with the story does not count either.
    function tooMean(me) {
      var last = me.log.filter(function (l) { return !/^(off|real|private|help|unsure)$/.test(l.kind || ''); }).slice(-3);
      return last.length === 3 && last.every(function (l) { return /^(unkind|unsafe)$/.test(l.kind); });
    }
    function takeOver(me, s) {
      var who = s && s.who !== 'teacher' ? s.who : info(me).cast[0], name = NAMES[who], good = me.log.some(function (l) { return l.kind === 'helps'; });
      if (s) faces(me, s); else scene.change({ people: { teacher: { mood: 'worried' } } });
      me.page = 0; me.problem = '';
      me.now = { free: true, done: true, over: true, level: 'not yet', list: (s && s.who !== 'teacher' ? [{ who: s.who, mood: s.mood, words: [s.says] }] : []).concat({ who: 'teacher', mood: 'worried', words: ['I’ll look after ' + name + ' now. A patient needs a doctor who is kind.'] }),
        back: { well: good ? 'You did help ' + name + ' in this story. So you know how to do it.' : '', tricky: 'You were unkind three times in a row. ' + name + ' didn’t feel safe with you anymore.', tip: 'Say sorry, and ask what the patient needs. You can try again with a new patient.' } };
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
      me.page = 0; me.now = { free: true, done: true, list: [{ who: s.who, mood: s.mood, words: [s.says] }].concat(s.who !== 'teacher' && (/^(mistake|unkind)$/.test(s.kind) || /\?/.test(s.says)) ? { who: 'teacher', mood: 'smile', words: ['I’ll help ' + NAMES[s.who] + ' with the rest now. We take good care of everyone here.'] } : []), back: { well: s.good, tricky: s.missed, tip: s.next }, level: s.level };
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
        me.busy = ''; me.known.push((NAMES[r.step.who] || 'Dr. Samira') + ' said: ' + r.step.says); goOn(me, r.step);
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
      var plot = newPlot(id), late = false, begun = toPart({ can: plot.can, limb: plot.limb, title: '', says: ['worried', ''], owl: '', truth: '', after: ['smile', ''], found: { heart: ['good', ''], eyes: ['good', ''], heat: ['fine', ''] }, needs: [] }, id, age, plot.cast);
      room(id, false, begun); var me = game;
      function write() {
        me.busy = 'I’m thinking of a new story for you.'; me.stuck = null; show();
        if (o.noAI) { play(ownStart(id, age)); return; }
        var spare = null; // the first start could be played: it is used when a better one takes too long
        function one(again, why) {
          return ask(startPrompt(id, age, plot) + (why ? '\n\nYOUR FIRST TRY WAS NOT GOOD ENOUGH: ' + why + ' Write all fields again.' : ''), '').then(function (r) {
            var s = r.ok ? checkStart(r.data, id, age, plot) : null; if (s && again) spare = { start: s, data: r.data, why: '' };
            if ((!s || BASE.told(r.data, plot.cast)) && again && !late && !/log in/i.test(r.error || '')) return one(false, !r.ok ? '' : s ? BASE.leaks(r.data) || 'The start names the reason already, or "left" is about something new.' : faulty(r.data, plot)).then(function (second) { return second.start || !s ? second : { start: s, data: r.data, why: '' }; });
            return { start: s, data: r.data, why: String(r.error || '') };
          });
        }
        Promise.race([one(true), new Promise(function (done) { setTimeout(function () { late = true; done(spare || { why: '' }); }, MAKE_MS); })]).then(function (r) {
          if (!alive || game !== me) return;
          if (/log in/i.test(r.why)) { me.busy = ''; me.stuck = { words: r.why, again: write }; show(); return; }
          if (r.start) { remember(r.start.title, r.start.can); var made = toPart(r.start, id, age, plot.cast); made.begun = { prompt: startPrompt(id, age, plot), data: Object.assign({}, r.data, { did: made.did }), age: age, cast: made.cast, waits: Boolean(made.askFirst) }; play(made); } else play(ownStart(id, age));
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
      var p = P(me), b = me.now.back, title = me.made ? 'New story: ' + p.title : T.places.filter(function (x) { return x.id === me.place; })[0].title;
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

  root.DoctorStory = { start: start, stop: stop, part: part, lookBack: lookBack, skills: skillSet, own: OWN, make: { plot: newPlot, start: startPrompt, check: checkStart, part: toPart, next: storyPrompt, step: checkStep, rest: BASE.restPrompt, told: BASE.told, whole: BASE.checkWhole } };
})(typeof window !== 'undefined' ? window : this);
