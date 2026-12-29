// Career Quest: the Chef story. Three rooms, for all three ages.
// The screens are the same as in career-pilot-story.js. The pictures come from career-chef-stage.js.
(function (root) {
  'use strict';

  var NAMES = { cookPaloma: 'Paloma', cookNico: 'Nico', cookAmara: 'Amara', cookKenji: 'Kenji', kai: 'Adam', zuri: 'Zuri', mika: 'Mika', ravi: 'Ravi', noor: 'Noor', finn: 'Finn', luna: 'Luna', diego: 'Diego', imani: 'Imani', bao: 'Milo', isla: 'Isla', malik: 'Malik', anya: 'Anya', tama: 'Tama', yara: 'Yara', grandma: 'Grandma', grandpa: 'Grandpa', nana: 'Nana', dad: 'Oskar', dadBald: 'Tomas', dadBeard: 'Erik', mom: 'Nadia', momCurly: 'Lucia', momScarf: 'Salma', traveler1: 'Hugo', traveler2: 'Rita', traveler3: 'Mrs. Park', traveler4: 'Lena', traveler5: 'Kofi', cafe: 'Pia', maya: 'Maya', walter: 'Walter', leo: 'Leo', olga: 'Olga', nils: 'Nils' };
  // For the cards on the page where the child picks a room
  var CARDS = {
    taste: { '6-8': ['Paloma’s soup tastes odd. Can you make it better?'], '9-10': ['Your guests leave something on their plates. Find out why.'], '11-12': ['40 guests want your dessert, and it takes too long.'] },
    dinner: { '6-8': ['Nico does all the work alone. Lead the team!'], '9-10': ['Four plates are ready. Are they all right, and safe for Maya?'], '11-12': ['So much good food is left tonight. What do you do with it?'] },
    truck: { '6-8': ['The cones are all gone. What do you make now?'], '9-10': ['The bridge is closed, and 20 swimmers are waiting on the other side.'], '11-12': ['Pia sells ice cream next door, and it’s cheaper.'] }
  };

  // ---------------------------------------------------------------
  // THE WORDS. The form is the same as in career-pilot-story.js
  // start: [who, what they say]     after: how the story begins, for each way to do the activity
  // option: say = the button, then = 'who:face|words', next = the next question, 'again' = the same question once more, or 'end'
  //   helped + well: a choice that worked.   hurt + tricky + tip: a choice that hurt somebody, and how much.   show: what changes in the picture
  // lead: what somebody says before a question      acts: the other jobs that the child does with the hands
  // ---------------------------------------------------------------
  var STORIES = {
    taste: {
      '6-8': {
        start: [['teacher', 'You’re the head chef today! Paloma needs your help. Tap Paloma!'],
          ['cookPaloma', 'I made my first soup today. But it tastes odd. What do I do?'],
          ['teacher', 'Don’t guess! Taste it first. Then add only what it needs.']],
        job: 'Make Paloma’s soup taste good.',
        after: ['cookPaloma:excited|Mmm! Now it tastes really good! We did it!'],
        first: 'more',
        close: 'teacher:happy|Good work, Chef! Now the soup is good today and tomorrow.',
        more: 'When something isn’t right, find out what it needs. Then change only that.',
        lead: { more: 'cookPaloma:happy|Look, I have a lemon, honey and pepper! Can I put it all in?', hot: 'kai:surprised|I’m your first guest! But ouch, my soup is too hot!', keep: 'cookPaloma:thinking|I want to make this soup again tomorrow. How will it taste the same?' },
        acts: { card: { type: 'recipeCard', title: 'Make the recipe card', job: 'Put what you used on the card.', after: 'cookPaloma:proud|Now I can make our soup again tomorrow!' } },
        q: {
          more: { ask: 'The soup is good now. What do you tell Paloma?', again: 'The soup in the pot is still good. What do you tell Paloma now?', options: [
            { say: 'Try one of them in a small bowl', then: ['cookPaloma:surprised|Honey? No, that’s too sweet! Good that it’s only a small bowl.'], next: 'hot', helped: 8, well: 'You tried one thing in a small bowl first. So the soup in the pot stayed good.' },
            { say: 'Stop here. It’s good now', then: ['cookPaloma:smile|You’re right! I won’t put anything else in.'], next: 'hot', helped: 7, well: 'You saw that the soup was good, and you stopped. So it stayed good.' },
            { say: 'Yes, put it all in!', then: ['cookPaloma:worried|I tried it in my bowl. Now it’s odd again, and I don’t know why!'], next: 'again', hurt: 7, tricky: 'Three new things went in at once. It tasted odd again, and nobody knew why.', tip: 'Add only what it needs. Then you know what helped.' }] },
          hot: { ask: 'Adam’s soup is too hot. What do you do?', again: 'Here is a new bowl for Adam. It’s hot too. What do you do now?', options: [
            { say: 'Let it cool down for a bit', then: ['kai:happy|Now it’s just right! This is so good!'], next: 'keep', helped: 7, well: 'Only one thing was wrong with Adam’s soup. So you changed only that.' },
            { say: 'Give Adam a wide bowl', then: ['kai:happy|In here it gets cool faster. Mmm, this is good!'], next: 'keep', helped: 8, well: 'You gave Adam a wide bowl. The soup got cool faster, and it still tasted good.' },
            { say: 'Pour cold water into it', then: ['kai:confused|It isn’t hot now. But it tastes like water!'], next: 'again', hurt: 6, tricky: 'The cold water made the soup cool. But then it didn’t taste good anymore.', tip: 'Fix only what is wrong, and keep what is good.' }] },
          keep: { ask: 'How will the soup taste the same tomorrow?', again: 'Paloma still wants to make the same soup tomorrow. What helps?', options: [
            { say: 'Write down what we used', then: ['cookPaloma:happy|Good idea! Here is an empty card.'], next: 'card', helped: 9, well: 'You wrote down what was in the soup. Now Paloma can make it again.' },
            { say: 'Keep a little soup to taste', then: ['cookPaloma:smile|Then I can taste both! And let’s make a card too.'], next: 'card', helped: 8, well: 'You kept a little soup and made a card. So Paloma can check if it’s the same.' },
            { say: 'Just remember it', then: ['cookPaloma:worried|Was it one spoon or two? I forgot it already!'], next: 'again', hurt: 5, tricky: 'Paloma wanted to remember it all. But she forgot it right away.', tip: 'When something works well, write it down.' }] }
        }
      },
      '9-10': {
        start: [['teacher', 'You’re the head chef today, and three guests are here for your new pizza. Tap Hugo!'],
          ['traveler1', 'Is it the one with onions and mushrooms? I love how onions taste on a pizza!'],
          ['teacher', 'Put onions and mushrooms on it. The rest is up to you! After the meal, we’ll look at the plates.']],
        job: 'Bake your new pizza with onions and mushrooms.',
        after: ['traveler1:excited|That smells so good! Can we start?', 'teacher:smile|Yes, enjoy it! When they’re finished, we’ll look at their plates.'],
        first: 'look',
        close: 'teacher:proud|First you asked why, and then you fixed it. That’s how a good pizza gets even better, Chef.',
        more: 'When something isn’t right, ask why before you change it.',
        lead: { one: 'traveler2:thinking|I left my mushrooms too. I just don’t like mushrooms.', second: 'teacher:proud|Everybody likes your pizza now, so it goes on the menu tomorrow.' },
        acts: {
          look: { type: 'comeBack', title: 'Look at the plates', job: 'Find out what all three guests left.', after: 'traveler1:smile|It was great, Chef. Thank you!' },
          second: { type: 'fixIt', title: 'Fix the onions', job: 'Try your ideas until all three plates come back empty.', after: 'traveler1:excited|Now the onions are soft and sweet. I ate every bite!' }
        },
        q: {
          look: { ask: 'Hugo says that it was great, but he left his onions. What do you do?', again: 'The onions are still on all three plates. What do you do now?', options: [
            { say: 'Ask Hugo why he left them', then: ['traveler1:thinking|Oh, I like the taste! But the pieces are so big, and they’re still hard.'], next: 'one', helped: 9, well: 'Hugo only said that it was great. You asked about the onions, and so you found out what was wrong.' },
            { say: 'Try a piece of the pizza yourself', then: ['traveler5:smile|The onions are hard, right? They taste good, but the pieces are too big for me.'], next: 'one', helped: 8, well: 'You tried it yourself. So you could feel what your guests meant.' },
            { say: 'Say thank you. He liked it!', then: ['traveler5:thinking|I left my onions too, Chef. I just didn’t want to say it.'], next: 'again', hurt: 6, tricky: 'Hugo wanted to be nice, and you didn’t ask any further. So nobody told you about the onions.', tip: 'People often say that something was great because they want to be nice. Look at what they do too.' }] },
          one: { ask: 'Only Rita left her mushrooms. What do you do about that?', again: 'Rita still doesn’t like mushrooms. What do you do this time?', options: [
            { say: 'Leave them off Rita’s slice', then: ['traveler2:happy|Oh, thank you! Then I’ll eat all of it.'], next: 'second', helped: 8, well: 'Only one person didn’t like the mushrooms. So you changed only that one slice.' },
            { say: 'Ask Rita what she’d like instead', then: ['traveler2:happy|Nothing, really. Just no mushrooms on my slice, please!'], next: 'second', helped: 9, well: 'You asked Rita what she wanted. It was only a small change, and it made her happy.' },
            { say: 'Take them off the whole pizza', then: ['traveler5:sad|Wait, I love the mushrooms! They were the best part.'], next: 'again', hurt: 6, tricky: 'Only Rita didn’t like the mushrooms, but you took them away from everybody.', tip: 'Look at how many people have the problem. For one person, a small change is enough.' }] },
          second: { ask: '50 guests get this pizza tomorrow. How will you find out if they like it?', again: 'You still want to know what the 50 guests think tomorrow. How do you find out?', options: [
            { say: 'Look at the plates again', then: ['traveler5:happy|Good idea, Chef. That’s how you found out about the onions!'], next: 'end', helped: 9, well: 'You planned to look at the plates again. They show you what people really ate.' },
            { say: 'Ask what they would change', then: ['traveler2:smile|I can answer that! I’d like a little more sauce, please.'], next: 'end', helped: 9, well: 'You picked a question that nobody can answer with just yes. So people tell you something useful.' },
            { say: 'Ask them if it was good', then: ['traveler1:confused|I’d just say yes. I said that today too, and I left my onions.'], next: 'again', hurt: 5, tricky: 'It’s easy to say yes to that question, even when something is wrong.', tip: 'Ask a question that needs more than a yes or a no, like “What would you change?”' }] }
        }
      },
      '11-12': {
        start: [['teacher', 'You’re the head chef tonight, and Paloma has something to show you. Tap Paloma!'],
          ['cookPaloma', 'I practiced all week, Chef. Look, a flower made of sugar! The menu says that every dessert has one.'],
          ['teacher', '40 guests get their dessert at 8:00. That’s in 40 minutes. Let’s see how long one of them takes.']],
        job: 'Change the plate until all 40 are ready by 8:00.',
        // three ways to be on time: without the flower, with a small one, or with help from Nico. The story goes on from what the child did
        after: ['cookPaloma:sad|All 40 on time, that’s great! But my flower isn’t on it anymore. I practiced all week, and it’s on the menu.', 'cookPaloma:thinking|All 40 on time, and everybody gets a small flower! But the picture on the menu shows the big one.', 'cookPaloma:excited|All 40 on time, and they all have my flower! Nico was a big help. But now the sink is full of Nico’s pots.'],
        first: 'flower',
        begin: { none: ['flower'], small: ['menu'], help: ['pots'] },
        close: 'teacher:proud|40 plates, and all of them on time. That was your call, Chef.',
        more: 'Before you add one more thing, ask yourself who would miss it.',
        lead: { simple: 'cookPaloma:thinking|20 plates are ready, Chef. On five of them, the strawberries sit a little crooked.', tomorrow: 'cookPaloma:happy|Everybody had their dessert at 8:00! So what do we do tomorrow?' },
        acts: {},
        q: {
          flower: { ask: 'One flower takes 3 minutes. What do you do with Paloma’s flowers?', again: 'You still need a plan for the flowers. What do you decide now?', options: [
            { say: 'Make one flower for each table', then: ['cookPaloma:smile|Only 10 flowers, so I can do that! Then a table has to share one, though.'], next: 'simple', helped: 9, well: 'You kept Paloma’s flowers, but only one for each table. So they were still special, and there was time.' },
            { say: 'Leave them out, and change the menu', then: ['cookPaloma:sad|I worked on them all week. But you’re right, dessert has to be on time.'], next: 'simple', helped: 7, well: 'You left out the flowers and changed the menu too. So nobody waited for something that didn’t come.' },
            { say: 'Keep all 40, and hurry up', then: ['cookPaloma:worried|I’m trying! But when I hurry, they break. That’s the third one already.'], next: 'again', hurt: 7, tricky: 'You wanted all 40 flowers in the same time. Paloma had to hurry so much that they broke.', tip: 'When there’s too much to do, make the work smaller. Hurrying makes more mistakes.' }] },
          menu: { ask: 'The guests will see the big flower on the menu. What do you do?', again: 'Paloma still needs an answer for the guests. What do you do this time?', options: [
            { say: 'Draw the small flower on the menu', then: ['cookPaloma:happy|I’ll draw it right now! Then everybody gets what they see.'], next: 'simple', helped: 9, well: 'You changed the menu, so it showed what the guests really got.' },
            { say: 'Tell the guests before they order', then: ['cookPaloma:smile|Okay! I’ll tell them that each small one is made by hand.'], next: 'simple', helped: 8, well: 'You told the guests about the change first. So nobody had to wonder about it.' },
            { say: 'Say nothing. Nobody will notice', then: ['cookPaloma:worried|The first guest just asked me where the big flower is. I didn’t know what to say.'], next: 'again', hurt: 6, tricky: 'You changed something that the guests could see on the menu, and nobody told them.', tip: 'When something is different from what people expect, tell them before they have to ask.' }] },
          pots: { ask: 'Nico left the pots to help with the flowers. What do you do now?', again: 'The pots are still in the sink. What do you do this time?', options: [
            { say: 'Wash the pots together with Nico', then: ['cookPaloma:happy|I’m coming too! With three of us, they’ll be clean in no time.'], next: 'simple', helped: 9, well: 'You saw what Nico had left behind to help Paloma. So you helped with that too.' },
            { say: 'Ask Paloma to help Nico now', then: ['cookPaloma:smile|Of course! Nico helped me, so now I’ll help Nico.'], next: 'simple', helped: 9, well: 'You made sure that the help went both ways. That’s fair, and it makes a good team.' },
            { say: 'Nico can do them alone, after work', then: ['cookPaloma:sad|But Nico only has so many because of my flowers. That’s not fair.'], next: 'again', hurt: 7, tricky: 'Nico helped Paloma and then had to stay longer alone because of it.', tip: 'When somebody helps you, think about the work they had to leave.' }] },
          simple: { ask: 'It’s 7:45, and 20 more plates are missing. What do you do with those five?', again: 'It’s 7:50 now, and three new plates have a crumb next to the tart. What do you do this time?', options: [
            { say: 'Send them out. They’re good', then: ['cookPaloma:happy|You’re right, nobody will notice. On to the next 20!'], next: 'tomorrow', show: 'late', helped: 8, well: 'You saw that the plates were good enough. So you had time for the guests who still had none.' },
            { say: 'Fix only the worst one', then: ['cookPaloma:smile|Done, that took one minute. The others look fine.'], next: 'tomorrow', show: 'late', helped: 8, well: 'You fixed only what a guest would really notice. That took one minute, not ten.' },
            { say: 'Make all of them again', then: ['cookPaloma:worried|They look almost the same as before. And we lost five minutes.'], next: 'again', hurt: 6, tricky: 'You made good plates a second time. It took five minutes, and nobody saw a difference.', tip: 'Ask yourself if it’s good enough for what you need. If it is, stop.' }] },
          tomorrow: { ask: '40 new guests come tomorrow. What’s your plan?', again: 'Paloma still needs a plan for tomorrow. What do you tell her?', options: [
            { say: 'Make the big flowers in the morning', then: ['cookPaloma:excited|Then there’s time for all 40! I’ll have to start two hours earlier, but I want to.'], next: 'end', helped: 9, well: 'You moved the slow part to the morning. It’s more work for Paloma, but she chose it.' },
            { say: 'Do it the same way as today', then: ['cookPaloma:smile|Good, we know that it works. So we’ll be on time again!'], next: 'end', helped: 8, well: 'You kept what worked. So everybody knows what to do, and tomorrow will be calm.' },
            { say: 'Make 40 big flowers, and start an hour earlier', then: ['cookPaloma:worried|In one hour, I can make 20. For 40, I need two hours.'], next: 'again', hurt: 6, tricky: 'You planned one hour for work that takes two.', tip: 'Before you plan the next day, find out how long the work really takes.' }] }
        }
      }
    },
    dinner: {
      '6-8': {
        start: [['teacher', 'It’s taco night, and you’re the head chef! Look at Nico. Tap Nico!'],
          ['cookNico', 'I have all the jobs! I can’t do all of this alone.'],
          ['teacher', 'Then share the jobs! The pictures show who is good at what.']],
        job: 'Give the jobs to the three cooks.',
        after: ['cookNico:happy|Everything is ready! That was much better with three.'],
        first: 'now',
        close: 'teacher:happy|You gave everyone a job, and you said thank you. That’s a good head chef!',
        more: 'Say who does what. Then nobody has to guess.',
        lead: { now: 'cookKenji:thinking|I’m done with my job, Chef. What do I do now?', big: 'cookAmara:smile|The cheese for the tacos is ready. Look!' },
        acts: { taco: { type: 'cook', task: { orders: 2 }, title: 'Make tacos for the guests', job: 'Cook a taco for Grandma and one for Malik.', after: 'grandma:happy|This taco is wonderful! You’re a great chef!' } },
        q: {
          now: { ask: 'Kenji wants to help. What do you tell him?', again: 'Kenji still doesn’t know what to do. What do you tell him now?', options: [
            { say: 'Please put four plates on the table', then: ['cookKenji:happy|Four plates on the table. I can do that!'], next: 'big', helped: 9, well: 'You told Kenji exactly what to do. So he could start right away.' },
            { say: 'Please help Amara cut the cheese', then: ['cookKenji:happy|Okay! Two of us are faster.'], next: 'big', helped: 8, well: 'You told Kenji who needs help. So he knew where to go.' },
            { say: 'Just do something', then: ['cookKenji:confused|Something? But what do you need?'], next: 'again', hurt: 5, tricky: 'Kenji wanted to help, but he didn’t know how.', tip: 'Say exactly what you need. Then others can help you.' }] },
          big: { ask: 'The pieces are too big for a taco. What do you do?', again: 'The pieces are still too big. What do you do now?', options: [
            { say: 'Show Amara how small they should be', then: ['cookAmara:happy|Oh, that small! Now I know.'], next: 'taco', helped: 9, well: 'You showed Amara the right size. So she could do her job well.' },
            { say: 'Ask Amara to cut them one more time', then: ['cookAmara:smile|Okay! I’ll make two small pieces out of each one.'], next: 'taco', helped: 7, well: 'You told Amara what was still missing, and she did it herself.' },
            { say: 'Take it away and do it alone', then: ['cookAmara:sad|But that was my job. I can do it!'], next: 'again', hurt: 6, tricky: 'You took the job away from Amara. She was sad, and you had more work.', tip: 'Show others how it works. Then they can do it on their own.' }] },
          taco: { ask: 'Grandma says that you’re a great chef. What do you say?', again: 'Grandma is still here. What do you tell her now?', options: [
            { say: 'Thank you! My team helped me', then: ['cookNico:happy|Yes, we made it together!'], next: 'end', helped: 9, well: 'You told Grandma about your team. So Nico, Amara and Kenji were proud too.' },
            { say: 'Call the three cooks over', then: ['grandma:happy|So you all made this? Thank you, all of you!'], next: 'end', helped: 9, well: 'You called your team. So Grandma could say thank you to everyone.' },
            { say: 'Yes, I did it all alone!', then: ['cookAmara:sad|Alone? But we helped you.'], next: 'again', hurt: 7, tricky: 'You said that you did it alone. But three people had helped you.', tip: 'When something goes well, tell people who helped you.' }] }
        }
      },
      '9-10': {
        start: [['teacher', 'The kitchen is full tonight, and you’re the head chef. Nico has something for you. Tap Nico!'],
          ['cookNico', 'Four plates are ready, Chef! Can I take them out to the guests?'],
          ['cookAmara', 'One of them is for Maya. Maya can’t eat nuts. Even a tiny bit makes her sick.'],
          ['teacher', 'Then nothing goes out before you’ve looked at it. That’s called the last check, and it’s the head chef’s job.']],
        job: 'Check the four plates before they go out.',
        after: ['cookAmara:worried|The wrong sauce was my mistake. The two bottles look the same, and I was in a hurry.', 'cookNico:sad|I forgot something on a plate again. That’s the third time tonight!', 'cookKenji:worried|Salma said no onions. I even read it! And then I put them on, like I always do.', 'cookNico:worried|Chef! Table 7 got Tomas’s plate, and they’ve already started eating!', 'cookNico:worried|Warming up the cold plate took ten more minutes. Erik has been waiting a long time now.', 'cookKenji:thinking|It was a long blond hair, Chef. It has to be Amara’s. I don’t think Amara knows.'],
        begin: { sauce: ['sauce'], missing: ['missing'], extra: ['extra'], table: ['table'], cold: ['cold'], hair: ['hair'] },
        first: 'sauce',
        close: 'teacher:proud|Mistakes happen in every kitchen. You found them in time, and you told Maya the truth. That’s why people trust you!',
        more: 'Look once more before something goes out. It’s easier to fix it now than later.',
        lead: { nut: 'cookKenji:worried|And Maya’s plate, Chef? I didn’t put any nuts on it! How did one get there?' },
        acts: { nut: { type: 'nutTrail', title: 'Find out how the nut got there', job: 'Look for clues, and find the thing that brought the nut onto Maya’s plate.', after: 'maya:thinking|Thank you! But everybody else is almost done eating. Why did my food take so long?' } },
        q: {
          sauce: { ask: 'Amara mixed up two bottles that look the same. What do you do?', again: 'The two bottles still look the same. What do you do now?', options: [
            { say: 'Put a big label on each bottle', then: ['cookAmara:happy|Now I can see it right away, even when I’m in a hurry!'], next: 'nut', helped: 9, well: 'You changed the bottles. Now nobody can mix them up so easily, not even in a hurry.' },
            { say: 'Taste a drop before it goes on the plate', then: ['cookAmara:smile|One drop on a spoon. That’s quick, and then I’m sure.'], next: 'nut', helped: 8, well: 'You gave Amara a quick way to check. So a mix-up gets noticed before it’s on a plate.' },
            { say: 'Tell Amara to be more careful', then: ['cookAmara:worried|I was careful! But they really do look the same.'], next: 'again', hurt: 5, tricky: 'Amara was already careful. The bottles still look the same, so it can happen again.', tip: 'When a mistake is easy to make, change the thing that makes it easy.' }] },
          missing: { ask: 'Nico forgot something for the third time tonight. What do you do?', again: 'Nico still looks unhappy, and more plates are coming. What do you do now?', options: [
            { say: 'Ask Nico what makes it so hard tonight', then: ['cookNico:thinking|I can’t read the cards from the stove. So I try to remember them all.', 'cookNico:happy|I could hang them up right here!'], next: 'nut', helped: 9, well: 'You asked first. So you found out the real reason, and Nico had an idea.' },
            { say: 'Hang the cards where Nico can see them', then: ['cookNico:happy|Oh, that’s much better! I don’t have to remember everything now.'], next: 'nut', helped: 9, well: 'You made it easier for Nico. Now Nico can look instead of trying to remember.' },
            { say: 'Do Nico’s plates yourself from now on', then: ['cookNico:sad|Then you don’t trust me anymore, right?'], next: 'again', hurt: 7, tricky: 'You wanted to help, but you took the work away. Nico felt bad and didn’t learn how to do it better.', tip: 'When something goes wrong again and again, find out why. Then change that.' }] },
          extra: { ask: 'Kenji wants to know what to do with the plate with onions. What do you say?', again: 'Salma is still waiting for a plate without onions. What do you do now?', options: [
            { say: 'We make a new plate for Salma', then: ['momScarf:happy|Thank you! I always taste onions, even a tiny bit.'], next: 'nut', helped: 9, well: 'You made a new plate. So Salma really got what she asked for.' },
            { say: 'Ask Salma if a new one is worth the wait', then: ['momScarf:smile|How nice that you ask! Yes, please. I’m happy to wait.'], next: 'nut', helped: 8, well: 'You told Salma what happened and let her choose. So waiting was okay for her.' },
            { say: 'Pick the onions off. Nobody will notice', then: ['momScarf:thinking|Hm. I can still taste onions. Didn’t anybody read my card?'], next: 'again', hurt: 7, tricky: 'You hid the mistake, but Salma could taste it. Now she isn’t sure if anybody listens to her.', tip: 'Hiding a mistake doesn’t fix it. Make it right, or say what happened.' }] },
          table: { ask: 'Table 7 is already eating Tomas’s dinner. What do you do?', again: 'Tomas still has no dinner. What do you do now?', options: [
            { say: 'Let them eat, and cook a new one for Tomas', then: ['dadBald:smile|Oh, so that’s what happened! No problem, I still have my bread.'], next: 'nut', helped: 9, well: 'You left Table 7 their food and cooked a new one. So in the end, everybody had a good dinner.' },
            { say: 'Go to both tables and explain it', then: ['dadBald:happy|You came yourself? That’s really nice. Then I’ll wait a little longer.'], next: 'nut', helped: 9, well: 'You told both tables what happened. So nobody sat there wondering.' },
            { say: 'Bring Tomas the plate from Table 7', then: ['dadBald:surprised|But somebody has already eaten from this one!'], next: 'again', hurt: 8, tricky: 'It was the right food, but another guest had already eaten from it. Nobody wants that.', tip: 'Food that was on another table can’t go to somebody else. Cook it again.' }] },
          cold: { ask: 'Erik has been waiting a long time. What do you do?', again: 'Erik is still waiting and looks at the door. What do you do now?', options: [
            { say: 'Tell Erik what happened, and bring some bread', then: ['dadBeard:smile|Thanks for telling me! With bread, I can wait a bit longer.'], next: 'nut', helped: 9, well: 'You told Erik what was going on. Waiting is easier when you know why.' },
            { say: 'Cook Erik’s plate before all the others', then: ['cookNico:smile|Okay! Then the next table waits two minutes longer. That’s fair.'], next: 'nut', helped: 8, well: 'Erik had waited the longest, so you put his plate first.' },
            { say: 'Say nothing. It’ll be ready soon', then: ['dadBeard:cross|Did everybody forget about me? Maybe I should just go home.'], next: 'again', hurt: 6, tricky: 'You knew that it was almost ready, but Erik didn’t. So he thought that nobody cared.', tip: 'When somebody has to wait, tell them why and how long.' }] },
          hair: { ask: 'Amara doesn’t know about the hair. How do you say it?', again: 'Amara still has no hat on. What do you do now?', options: [
            { say: 'Tell Amara quietly, just the two of you', then: ['cookAmara:surprised|Oh! Thanks for telling me like this. I’ll go and get my hat.'], next: 'nut', helped: 9, well: 'You told Amara quietly. So she could fix it without feeling bad in front of everybody.' },
            { say: 'Remind the whole team to wear a hat', then: ['cookAmara:happy|Oh, right! Mine is still in my bag.'], next: 'nut', helped: 8, well: 'You reminded everybody and didn’t point at anyone. Amara knew what to do.' },
            { say: 'Say it loudly, so that everybody learns from it', then: ['cookAmara:sad|Now they’re all looking at me. I didn’t do it on purpose.'], next: 'again', hurt: 8, tricky: 'Everybody heard it, and Amara was embarrassed. She thought about that, and not about the hat.', tip: 'Tell someone about a mistake when nobody else is listening.' }] },
          nut: { ask: 'Maya wants to know why her food took so long. What do you say?', again: 'Maya can see that something isn’t right. What do you say now?', options: [
            { say: 'There was a nut on your first plate. This one is safe', then: ['maya:surprised|Oh! Good that you looked so closely. Thank you!'], next: 'end', helped: 9, well: 'You told Maya the truth. She has to know such things, because nuts make her sick.' },
            { say: 'It was our mistake. Do you want to see how we fixed it?', then: ['maya:happy|Yes, please! A clean one just for me? Now I can eat without worrying.'], next: 'end', helped: 9, well: 'You said it honestly and showed Maya what you changed. So she could trust your food.' },
            { say: 'There were just so many guests tonight', then: ['maya:thinking|Oh, okay. Then it wasn’t because of the nuts? I was a bit worried.'], next: 'again', hurt: 8, tricky: 'You didn’t want to scare Maya. But nuts make her sick, so she has to know what really happened.', tip: 'Tell people the truth when it’s about their health, even if it’s not easy to say.' }] }
        }
      },
      '11-12': {
        start: [['teacher', 'The last guests are leaving, and you reached today’s goal! But Amara doesn’t look happy. Tap Amara!'],
          ['cookAmara', 'Look at all the food that’s left, Chef. We throw some of it away every single evening.'],
          ['cookKenji', 'There’s a neighborhood table around the corner. People who can’t pay for dinner eat there for free.'],
          ['teacher', 'That’s a good thought! But first we have to find out which food is still safe to eat.']],
        job: 'Find out which food is still good and which isn’t.',
        after: ['cookNico:thinking|That’s a whole box of good food. But it’s late, Chef. Throwing it all away would be a lot faster.'],
        first: 'box',
        close: 'teacher:proud|Tonight, food that was almost trash became a warm dinner. You made that happen, Chef!',
        more: 'Before you throw something away, think about who could still use it.',
        lead: { plates: 'cookKenji:happy|I called them! Ten people are waiting there, and there’s nothing warm to eat yet. What can we make?' },
        acts: { plates: { type: 'rescueDish', title: 'Invent the rescue dish', job: 'Invent a new dish from the food that’s left.', after: 'mom:excited|Mmm, what smells so good? Are you still open? We’d buy all ten plates, and we’ll pay well!' } },
        q: {
          box: { ask: 'It’s late, and there’s a box full of good food. What do you do?', again: 'The box is still there, and everybody looks at you. What do you do now?', options: [
            { say: 'Cook one big dish for the neighborhood table', then: ['cookAmara:happy|Yes! I’ll get the big pot.'], next: 'plates', helped: 9, well: 'You saw that the food was still good, and that people nearby could use it.' },
            { say: 'Ask who has time to stay and help', then: ['cookNico:smile|Okay, half an hour. If we all help, it’s quick.'], next: 'plates', helped: 9, well: 'You asked your team, because it was late. So the ones who stayed wanted to stay.' },
            { say: 'Throw it away. We’ll get fresh food tomorrow', then: ['cookAmara:sad|All of it? These carrots only look funny. And around the corner, people have nothing for dinner.'], next: 'again', hurt: 7, tricky: 'It was the fastest way. But the food was still good, and people around the corner were hungry.', tip: 'Before you throw food away, ask if it’s really bad, and who could still eat it.' }] },
          plates: { ask: 'Nadia wants to buy all ten plates, but the neighborhood table is waiting. What do you do?', again: 'You can still change your mind. What do you do now?', options: [
            { say: 'All ten plates go to the neighborhood table', then: ['mom:smile|Oh, of course! Then I’ll come back for dinner tomorrow.', 'walter:excited|A warm dinner! I haven’t eaten since this morning. Thank you so much!'], show: 'fed', next: 'end', helped: 9, well: 'You had already reached your goal. So you gave the food to the people who needed it most.' },
            { say: 'Sell two plates and give away eight', then: ['mom:happy|Two are enough for us. And here’s some extra money for the table!', 'olga:smile|The plates are so full that we can share. Look, Nils has already finished!'], show: 'fed', next: 'end', helped: 8, well: 'You found a way for both. Nadia got dinner, and there was still enough for the neighborhood table.' },
            { say: 'Sell all ten. That’s good money', then: ['walter:sad|Nothing warm today? Oh. Then I’ll just have some tea and go to bed.'], show: 'sold', next: 'again', hurt: 7, tricky: 'Earning money is part of the job, and there’s nothing wrong with that. But you already had enough for today, and ten people got no dinner.', tip: 'When you already have enough, think about who needs it more.' }] }
        }
      }
    },
    truck: {
      '6-8': {
        start: [['teacher', 'Oh no, the cones are all gone! Milo is first in line. Tap Milo!'],
          ['bao', 'No cones? But I need one hand for my scooter!'],
          ['teacher', 'Then let’s find another way! We can make a new kind of cone.']],
        job: 'Make a new cone that Milo can hold with one hand.',
        after: ['bao:excited|I only need one hand! This is better than the old cones!'],
        first: 'luna',
        close: 'teacher:happy|No cones and no straws, and still everyone got something. Well done, Chef!',
        more: 'When something is missing, look at what you still have.',
        lead: { luna: 'luna:smile|Ooh, can I have one of those too?', milk: 'noor:worried|Milk makes my tummy hurt. Is there anything for me?', noor: 'diego:surprised|My turn! But look, now the straws are gone too!' },
        acts: { noor: { type: 'shake', task: { people: ['noor'] }, title: 'Make a shake for Noor', job: 'Make a shake without milk for Noor.', after: 'noor:excited|So much fruit, and no milk! Thank you!' } },
        q: {
          luna: { ask: 'Now everything that we can roll is used up. What do you tell Luna?', again: 'Luna still wants something cold. What do you tell her now?', options: [
            { say: 'You can have a shake or a popsicle', then: ['luna:happy|Then I’ll take a popsicle!'], next: 'milk', helped: 9, well: 'You had no cones, so you gave Luna two other things to choose from.' },
            { say: 'I can put it in a cup for you', then: ['luna:happy|Good! Then it won’t drip on my book.'], next: 'milk', helped: 8, well: 'You used a cup, because the cones were gone. So Luna still got her ice cream.' },
            { say: 'No cones. Next, please!', then: ['luna:sad|Oh. Then I’ll go home.'], next: 'again', hurt: 7, tricky: 'You only told Luna what you didn’t have. So she wanted to go home.', tip: 'Don’t only say what is gone. Say what people can have.' }] },
          milk: { ask: 'Noor can’t have milk. What do you do?', again: 'Noor still wants a shake without milk. What do you do now?', options: [
            { say: 'Use coconut milk', then: ['noor:happy|I can drink that! And I love coconut!'], next: 'noor', helped: 9, well: 'You looked at what else was on the shelf. So Noor could have a shake too.' },
            { say: 'Ask Noor what she likes', then: ['noor:smile|I like all fruit! And I can drink coconut milk.'], next: 'noor', helped: 8, well: 'You asked Noor what she likes. So you knew what to make for her.' },
            { say: 'Use only a little milk', then: ['noor:worried|No, thank you. A little milk hurts too.'], next: 'again', hurt: 8, tricky: 'Noor can’t have any milk. A little milk would hurt her too.', tip: 'When somebody can’t have something, leave it out completely.' }] },
          noor: { ask: 'Now you have no straws! What do you do for Diego?', again: 'Diego is still waiting for his shake. What do you do now?', options: [
            { say: 'Give Diego a spoon', then: ['diego:happy|I can eat my shake! And I get all the fruit.'], next: 'end', helped: 8, well: 'The straws were gone, so you used a spoon. You found another way again!' },
            { say: 'Leave the lid off, so he can drink it', then: ['diego:excited|Mmm! Look, now I have a milk mustache!'], next: 'end', helped: 8, well: 'Without a lid, Diego didn’t need a straw at all.' },
            { say: 'Close the truck for today', then: ['diego:sad|But you still have so many good things in there!'], next: 'again', hurt: 6, tricky: 'Only the straws were gone, and you wanted to close the whole truck.', tip: 'Before you give up, look at what you still have.' }] }
        }
      },
      '9-10': {
        start: [['teacher', 'Today we bring ice cream to a swim team. They’re training at the beach on the other side of the lake. This is Lena, their coach. Tap Lena!'],
          ['traveler4', 'Chef, the big bridge is closed! Your truck can’t drive to the beach. And my 20 swimmers have waited for your ice cream all week.'],
          ['teacher', 'Then we go by boat! Boats leave from the pier. But first we have to get our truck there. Let’s look at the map.']],
        job: 'Drive the truck to the pier, where the boats are.',
        after: ['grandpa:smile|Hello there! You need a boat to the beach? This one is mine.'],
        first: 'boat',
        close: 'teacher:proud|The bridge was closed, and 20 swimmers still got their ice cream. Well done, Chef!',
        more: 'When the way is blocked, think about where you want to go. There’s often another way.',
        lead: { boat: 'grandpa:smile|I was just going out to fish. The fish are waiting for me!', beach: 'imani:thinking|But where do you put everything? There’s no table here.', tomorrow: 'traveler4:happy|That was wonderful! Can you come back tomorrow? The bridge is closed until Friday, though.' },
        acts: { beach: { type: 'loadBoat', title: 'Load the boat', job: 'Take what the beach needs, and keep the boat level.', after: 'finn:excited|Ice cream by boat! That’s the best thing I’ve ever seen!' } },
        q: {
          boat: { ask: 'You need the boat, but Grandpa wants to go fishing. What do you say?', again: 'Grandpa is still here, with his fishing rod. What do you say now?', options: [
            { say: 'Tell him who is waiting, and ask for his help', then: ['grandpa:happy|20 hungry swimmers? The fish can wait. Let’s go!'], next: 'beach', helped: 9, well: 'You told Grandpa why you needed his boat. So he knew how important it was, and he wanted to help.' },
            { say: 'Ask what he would like in return', then: ['grandpa:excited|A big bowl of vanilla! Then I’ll row you over, and I’ll fish later.'], next: 'beach', helped: 8, well: 'You didn’t only ask for something. You also thought about what Grandpa would like.' },
            { say: 'Say that it’ll only take five minutes', then: ['grandpa:thinking|Five minutes? I row that lake every day. It takes half an hour!'], next: 'again', hurt: 7, tricky: 'You made it sound like less than it was. Grandpa knew better, and then he wasn’t sure if he could trust you.', tip: 'When you ask for help, say honestly how much you need.' }] },
          beach: { ask: 'There’s no table at the beach. What do you do?', again: 'The ice cream is getting softer, and there’s still no table. What do you do now?', options: [
            { say: 'Ask the swimmers what they have here', then: ['imani:excited|We have a surfboard! We put it on two crates, and there’s your table!'], next: 'tomorrow', helped: 9, well: 'You asked the people who know the beach. They had something that you didn’t know about.' },
            { say: 'Serve it right out of the boat', then: ['finn:happy|Like an ice cream truck, but in the water! I’ll stand in line.'], next: 'tomorrow', helped: 9, well: 'You didn’t need a table at all. You used the boat, because it was already there.' },
            { say: 'Row back and get our table', then: ['imani:worried|That takes an hour! And it’s so hot. The ice cream won’t wait that long.'], next: 'again', hurt: 7, tricky: 'You wanted to do it the way you always do. But that takes too long when ice cream is in the sun.', tip: 'Before you go and get something, look at what is already there.' }] },
          tomorrow: { ask: 'The bridge stays closed until Friday. What’s your plan for tomorrow?', again: 'Lena still wants to know about tomorrow. What’s your plan now?', options: [
            { say: 'Ask Grandpa now if he has time tomorrow', then: ['grandpa:happy|I’ll fish early, and then I’m all yours. Good that you asked today!'], next: 'end', helped: 9, well: 'You asked Grandpa a day before. So he could plan his day too.' },
            { say: 'Write down the way and what goes in the boat', then: ['traveler4:happy|Smart! Then you’ll be here much faster tomorrow.'], next: 'end', helped: 8, well: 'You found a way that works, and you kept it for the next day.' },
            { say: 'Drive to the bridge and see if it’s open', then: ['traveler4:worried|But the sign says Friday. You’d stand there with all the ice cream again!'], next: 'again', hurt: 6, tricky: 'You hoped that the bridge would open early. If not, you’d have the same problem again tomorrow.', tip: 'Don’t only hope that a problem goes away. Have a plan that works even if it stays.' }] }
        }
      },
      '11-12': {
        start: [['teacher', 'Pia opened a stand next to us this morning, and half of our line is gone. Mrs. Park has already been there. Tap Mrs. Park!'],
          ['traveler3', 'Pia’s ice cream is good! I still like yours too. But look how many people are over there.'],
          ['teacher', 'So why do they all go to Pia? We could guess. Or we could go over there and ask them.']],
        job: 'Find out why people go to Pia.',
        after: ['momCurly:happy|Nobody has ever asked me that before! Now I’d really like to know what’s in your shakes.'],
        first: 'plan',
        close: 'teacher:proud|You found out what people want, and you and Pia both have work. That was your call, Chef.',
        more: 'Before you change something, ask people why they choose the other one.',
        lead: { plan: 'traveler3:thinking|So people want to know what you have. But Pia is still cheaper.', pia: 'cafe:thinking|Hi, I’m Pia. Half of the people go to you, and half to me. That isn’t enough for both of us.', board: 'traveler3:thinking|Tell me, is Pia’s ice cream worse than yours?' },
        acts: { board: { type: 'board', title: 'Make a board for the truck', job: 'Choose what your new board says.', after: 'cafe:smile|That’s a good board! Now people can see what each of us has.' } },
        q: {
          plan: { ask: 'Pia sells her ice cream for less. What’s your plan?', again: 'Pia is still cheaper. What’s your plan now?', options: [
            { say: 'Keep the price, and show what’s in it', then: ['traveler3:smile|Then I know what I pay for. But some people will still go to Pia.'], next: 'pia', helped: 9, well: 'People told you that they couldn’t tell what you have. So you decided to show it, and you kept your price.' },
            { say: 'Offer a small size for less', then: ['traveler3:happy|A small one is just right for me! You make a bit less money with it, though.'], next: 'pia', helped: 8, well: 'You made something for people who want to pay less. It brings less money, but more people.' },
            { say: 'Make everything cheaper than Pia', then: ['cafe:worried|Then I have to go even lower. Soon we’ll both earn nothing!'], next: 'again', hurt: 7, tricky: 'You made your price lower, and Pia made hers lower too. So you both earned less.', tip: 'You don’t have to be the cheapest. Show people what’s special about your work.' }] },
          pia: { ask: 'Pia wants to find an answer with you. What do you suggest?', again: 'Pia is still here and wants to talk. What do you suggest now?', options: [
            { say: 'You sell ice cream, and I sell shakes', then: ['cafe:smile|Then I give up my shakes, and you give up your scoops. That’s fair.'], next: 'board', helped: 9, well: 'You and Pia each gave up something, and you both got something. That’s a good deal.' },
            { say: 'We make one big sundae together', then: ['cafe:excited|Your fruit and my ice cream! We have to share the money, but nobody else has that.'], next: 'board', helped: 9, well: 'You put your fruit and Pia’s ice cream together. You share the money, but it’s something new.' },
            { say: 'You go to the other side of the lake', then: ['cafe:sad|There’s nobody over there. Would you go?'], next: 'again', hurt: 7, tricky: 'Your idea was only good for you. Pia would have had no guests at all.', tip: 'A good deal helps both sides. Ask yourself if you would take it too.' }] },
          board: { ask: 'Pia can hear you. What do you tell Mrs. Park?', again: 'Mrs. Park is still waiting for a good answer. What do you tell her?', options: [
            { say: 'No, it’s different. Here’s what we make', then: ['traveler3:happy|That helps! A shake today, then, and a cone tomorrow.'], next: 'end', helped: 9, well: 'You told Mrs. Park what is different, and you were fair to Pia.' },
            { say: 'Try both, and then you decide', then: ['cafe:happy|Good idea! Here, take a spoon of mine.'], next: 'end', helped: 8, well: 'You let Mrs. Park find out on her own. That was fair to Pia too.' },
            { say: 'Yes, ours is much better', then: ['cafe:cross|I can hear you! I thought we had a deal.'], next: 'again', hurt: 8, tricky: 'You and Pia had just made a deal, and then you said something bad about her ice cream.', tip: 'Stick to a deal, also when it would be easy to forget it.' }] }
        }
      }
    }
  };

  // What the picture shows while the words are said. One beat for each part of the start. dress: who has left, from which question on
  var STAGE = {
    taste: {
      '6-8': { act: 'soup', keys: ['all'], people: ['cookPaloma'], dress: { card: { kai: { away: true } } }, beats: [{ light: 'cookPaloma', people: { cookPaloma: 'worried' } }, { light: 'cookPaloma', mood: 'worried' }, { mood: 'smile' }] },
      '9-10': { act: 'pizza', task: { must: ['onion', 'mushroom'] }, keys: ['all'], people: ['traveler1', 'traveler2', 'traveler5'], beats: [{ light: 'traveler1', people: { traveler1: 'smile', traveler2: 'smile', traveler5: 'smile' } }, { light: 'traveler1', mood: 'happy' }, { mood: 'smile' }] },
      '11-12': { act: 'modelPlate', keys: ['none', 'small', 'help'], people: ['cookPaloma'], beats: [{ light: 'cookPaloma', people: { cookPaloma: 'proud' } }, { light: 'cookPaloma', mood: 'proud' }, { mood: 'thinking' }] }
    },
    dinner: {
      '6-8': { act: 'jobs', task: { few: true }, keys: ['all'], people: ['cookNico', 'cookAmara', 'cookKenji'], beats: [{ light: 'cookNico', people: { cookNico: 'worried', cookAmara: 'bored', cookKenji: 'bored' } }, { light: 'cookNico', mood: 'worried' }, { mood: 'smile' }] },
      '9-10': { act: 'lastCheck', keys: ['sauce', 'missing', 'extra', 'table', 'cold', 'hair'], people: ['cookNico', 'cookAmara', 'cookKenji'], beats: [{ light: 'cookNico', people: { cookNico: 'happy', cookAmara: 'thinking', cookKenji: 'smile' } }, { light: 'cookNico', mood: 'happy' }, { light: 'cookAmara', mood: 'thinking' }, { mood: 'smile' }] },
      '11-12': { act: 'keepIt', keys: ['all'], people: ['cookNico', 'cookAmara', 'cookKenji'], beats: [{ light: 'cookAmara', people: { cookNico: 'smile', cookAmara: 'sad', cookKenji: 'thinking' } }, { light: 'cookAmara', mood: 'sad' }, { light: 'cookKenji', mood: 'thinking' }, { mood: 'thinking' }] }
    },
    truck: {
      '6-8': { act: 'newCone', keys: ['all'], people: ['bao', 'luna', 'noor'], dress: { milk: { bao: { away: true } }, noor: { luna: { away: true } } }, beats: [{ light: 'bao', people: { bao: 'sad', luna: 'thinking', noor: 'smile' } }, { light: 'bao', mood: 'sad' }, { mood: 'happy' }] },
      '9-10': { act: 'roadMap', keys: ['all'], people: ['traveler4'], beats: [{ light: 'traveler4', people: { traveler4: 'worried' } }, { light: 'traveler4', mood: 'worried' }, { mood: 'happy' }] },
      '11-12': { act: 'askLine', keys: ['all'], people: ['traveler3', 'cafe'], beats: [{ light: 'traveler3', people: { traveler3: 'thinking', cafe: 'smile' } }, { light: 'traveler3', mood: 'smile' }, { mood: 'thinking' }] }
    }
  };
  Object.keys(STAGE).forEach(function (id) { Object.keys(STAGE[id]).forEach(function (a) { STAGE[id][a].dress = STAGE[id][a].dress || {}; }); });

  // ---------------------------------------------------------------
  // THE SKILLS. Every room and age has one main skill and two mini skills. [name, how a head chef shows it]
  // ---------------------------------------------------------------
  var MAIN = {
    taste: ['Improving your work', 'tries something, finds out what is not right yet, and makes it better'],
    dinner: ['Leading a team', 'gives others a part of the work, helps them do it well, and thinks about how they are doing'],
    truck: ['Finding another way', 'does not give up when something is missing or goes wrong, and finds something else that works']
  };
  var MINI = {
    one: ['Changing only what’s needed', 'finds out what is missing or too much, and changes only that'],
    write: ['Writing it down', 'keeps what worked, so that it works again next time'],
    feedback: ['Taking feedback well', 'hears that somebody does not like it, and finds out what is useful in it'],
    why: ['Asking why first', 'finds out the real reason before changing anything'],
    simple: ['Keeping it simple', 'leaves out what nobody would miss'],
    done: ['Knowing when it’s done', 'stops when it is good enough for what it is for'],
    clear: ['Giving clear jobs', 'says who does what, so that nobody has to guess'],
    praise: ['Sharing the praise', 'says who helped when something went well'],
    chance: ['Giving someone a chance', 'lets somebody learn something new, in a small and safe way'],
    enough: ['Knowing what’s enough', 'sees when a goal is reached, and then thinks about others too'],
    honest: ['Being honest', 'says what really happened, even when it was a mistake'],
    mistakes: ['Handling mistakes', 'says what to do better next time, without making the person feel small'],
    together: ['Deciding together', 'asks the people who have to do it before promising something'],
    limits: ['Setting limits', 'says what is possible and until when, and keeps to it'],
    use: ['Using what you have', 'looks at what is still there, not only at what is missing'],
    offer: ['Offering a choice', 'says what people can have when they cannot get the thing they wanted'],
    waste: ['Wasting less', 'uses things in time, while they are still good'],
    test: ['Testing your idea', 'tries it once in a small way before doing it many times'],
    plan: ['Thinking ahead', 'looks at what could get in the way before starting'],
    help: ['Asking for help', 'says honestly what is needed, and thinks about the other person too'],
    customer: ['Seeing it like a customer', 'finds out why people choose something, and does not only guess'],
    deal: ['Making a deal', 'finds something that is good for both sides, and keeps to it']
  };
  var SETS = {
    taste: { '6-8': ['one', 'write'], '9-10': ['feedback', 'why'], '11-12': ['simple', 'done'] },
    dinner: { '6-8': ['clear', 'praise'], '9-10': ['mistakes', 'honest'], '11-12': ['waste', 'enough'] },
    truck: { '6-8': ['use', 'offer'], '9-10': ['plan', 'help'], '11-12': ['customer', 'deal'] }
  };

  // What is true in each story. Gemini gets this when a child types an own idea, so that the story still fits together.
  // did: what the child found out or chose in the first activity, for each way to do it. cast: who can speak, when it is not only the people of the start
  var TRUE = {
    taste: {
      '6-8': { facts: 'Paloma is a cook in the team and made her first soup for lunch today. It tasted odd. The head chef and Paloma made it better together, and now the pot of soup is good. Paloma has a lemon, honey and pepper and wants to put them all in. Small bowls are there to try something without changing the pot. Adam is the first guest. His bowl of soup is too hot, and nothing else is wrong with it. Paloma wants to make the same soup again tomorrow, and she forgets easily what she put in. There is an empty recipe card.', did: 'The head chef tasted Paloma’s soup, changed it, tasted again, and made it good.', cast: ['cookPaloma', 'kai'] },
      '9-10': { facts: 'Three guests, Hugo, Rita and Kofi, eat the new pizza with onions and mushrooms. They all like the taste, also the taste of the onions. But all three left the onions on their plates, because the pieces are too big and still hard. Hugo first only says that it was great, because he wants to be nice. Only Rita left her mushrooms, because she does not like mushrooms. Kofi loves them. Only Hugo left a bit of crust, because he was full. Onions get soft and sweet when they are cut thin and cooked first. Tomorrow 50 guests get this pizza.', did: 'The head chef baked a new pizza with onions and mushrooms, and the three guests ate it.' },
      '11-12': { facts: '40 guests get their dessert at 8:00 tonight. Paloma is a cook in the team. She practiced sugar flowers all week, and the menu says that every dessert has one. One big flower takes Paloma 3 minutes. If every plate got a big flower that Paloma makes alone, only 25 of the 40 plates would be ready at 8:00. A small flower takes 1 minute. Nico is a cook in the team too, and with Nico’s help a flower takes half the time. Nico washes the pots. The guests sit at 10 tables. The menu can still be changed. When Paloma hurries, the flowers break. Flowers can be made in the morning, but then Paloma has to start two hours earlier, because Paloma makes 20 flowers in an hour.', did: { none: 'The head chef changed the dessert, so that all 40 are ready on time. There is no sugar flower on it anymore.', small: 'The head chef changed the dessert, so that all 40 are ready on time. Every plate has a small sugar flower now. The menu still shows the big one.', help: 'The head chef asked Nico to help Paloma with the sugar flowers. So all 40 desserts are ready on time and have a flower. But Nico had to leave the pots, and they are still dirty.' } }
    },
    dinner: {
      '6-8': { facts: 'It is taco night. Nico, Amara and Kenji are the three cooks of the head chef. Nico wanted to do everything alone and got tired. Now the jobs are shared, and the food is ready. Kenji is done and wants to help more. Four plates have to go on the table, and Amara still cuts cheese. Amara cuts the pieces too big for a taco, because nobody told her the size. Grandma is the first guest. She does not know that the three cooks helped.', did: 'The head chef gave each cook a job that they are good at.', cast: ['cookNico', 'cookAmara', 'cookKenji', 'grandma'] },
      '9-10': { facts: 'It is a busy evening. The head chef looks at every plate before it goes out to the guests. Nico, Amara and Kenji are the three cooks. Erik sits at Table 1, Tomas at Table 2, Salma at Table 3 and Maya at Table 4. Maya cannot eat nuts, not even a tiny bit, because nuts make her sick. The head chef found a nut on her plate before she got it, so she did not eat any of it. Kenji had baked a nut cake before, and one kitchen thing that touched the nuts was not washed. It was swapped for a clean one, and Maya gets a new, safe plate. Salma cannot stand onions. Amara has long blond hair and forgot her hat. Nico cannot see the order cards from the stove. The two sauce bottles look the same.', did: { sauce: 'The head chef found the wrong sauce on a plate. Amara had mixed up two bottles.', missing: 'The head chef saw that something was missing on a plate. Nico had forgotten it.', extra: 'The head chef found onions on Salma’s plate, and Salma had asked for no onions.', table: 'The head chef saw that a plate was for another table. Table 7 has already started eating Tomas’s dinner.', cold: 'The head chef saw that Erik’s plate was cold. Now Erik waits longer.', hair: 'The head chef found a blond hair on a plate. It is Amara’s.' } },
      '11-12': { facts: 'The restaurant is closing for tonight, and today’s goal of 500 dollars is reached. Nico, Amara and Kenji are the three cooks. A lot of kitchen food is left, and the head chef sorted out what is not safe. The rest is good and is enough for ten plates. It never comes from the plates of guests. Around the corner is the neighborhood table, where people who cannot pay for dinner eat for free. Ten people wait there tonight, among them Walter, Olga with her little son Nils, and the student Leo. They are hungry and have nothing warm to eat yet. They are friendly people like everybody else. Nadia is a new guest who comes in late, smells the new dish and wants to buy all ten plates. She did not know about the neighborhood table. Earning money is not wrong.', did: 'The head chef found out which food is still safe and kept it in a box.' }
    },
    truck: {
      '6-8': { facts: 'The ice cream truck stands at a lake. All the cones are sold out. The head chef made one new cone out of something else for Milo, who has only one hand free on his scooter. There was only enough for one new cone. There are still cups, spoons, ice cream, fruit, milk, oat milk, coconut milk and popsicles. Luna wants something cold too, and she has a book with her. Noor cannot have any milk, not even a little, because it makes her tummy hurt. She can drink oat milk and coconut milk. Later the straws are used up too, and Diego still wants a shake.', did: 'The head chef made a new cone, let Milo test it on his scooter, and made it better until it worked.', cast: ['bao', 'luna', 'noor', 'diego'] },
      '9-10': { facts: 'The big bridge over the lake is closed until Friday. Lena is a swim coach, and her 20 swimmers are waiting for ice cream at the beach on the other side. The truck could only get as far as the pier, because the other roads have tunnels that are too low or bridges that are too weak. Grandpa has a small rowing boat with four places. Rowing over takes half an hour. The ice cream, a bag of ice, the bowls and an umbrella came along. At the beach there is no table, no shade and no plug. The swimmers have a surfboard and two crates there. Imani and Finn are two of the swimmers.', did: 'The head chef read the signs on the map and found a road to the pier.', cast: ['traveler4', 'grandpa', 'imani', 'finn'] },
      '11-12': { facts: 'Pia opened an ice cream stand next to the truck this morning. She is friendly and did nothing wrong. Her ice cream is cheaper, but her line is long. The head chef asked four people why they went to Pia. Three of them said that they could not tell what the truck has: Finn is too small to look in, Nana did not want to ask, and Lucia cannot have nuts and could not find out what is in the shakes. Only Oskar looked at the price first. Mrs. Park wants to pay less. Half of the people go to Pia and half to the truck, so both earn too little. The truck has fresh fruit and a blender. Pia has cones and many flavors. When the truck gets cheaper, Pia has to get cheaper too, and both earn less.', did: 'The head chef asked people in Pia’s line and found out that they could not tell what the truck has.', cast: ['traveler3', 'momCurly', 'cafe'] }
    }
  };
  function skillSet(place, age) { return { main: MAIN[place], mini: SETS[place][age].map(function (k) { return MINI[k]; }) }; }

  var HE = ['cookNico', 'cookKenji', 'traveler1', 'traveler5', 'dadBeard', 'dad', 'dadBald', 'grandpa', 'kai', 'ravi', 'malik', 'finn', 'diego', 'bao', 'tama'], ROOM = { taste: 'the tasting kitchen, where new dishes are tried out', dinner: 'the dinner kitchen, where three cooks work for the head chef', truck: 'the ice cream truck at the lake' };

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
    return { well: well ? well.well : 'You found out what was going on before you decided. That’s what a good head chef does.', tricky: bad < 0 ? '' : past[bad].tricky, tip: bad < 0 ? more : past[bad].tip };
  }

  function mix(list) { for (var i = list.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = list[i]; list[i] = list[j]; list[j] = x; } return list; }
  var THINGS = { taste: 'a stove with pots, a window with herbs, a shelf, a table and a pizza oven', dinner: 'a long counter where the three cooks stand, a fridge, a stove, and aprons on hooks', truck: 'the pink ice cream truck, a cooler, a board, and the lake behind it' };
  var HEADER = 'You write a short, warm story for a children\'s website. The child who plays is the head chef today. Chef Marco, a kind owl, is the helper and talks to the child. Write in American English, with the words and the spelling that children in the United States use.\nTHE CHILD WHO PLAYS IS ALWAYS THE HEAD CHEF, NEVER A GUEST. Never ask the child to solve school work, and never test what they know about food. Every question is about how the head chef does the work and leads the people in it.\n\n';
  var CHEF = 'WHAT THE STORY IS ABOUT: a day in the work of a real head chef. Trying out dishes and making them better, leading the cooks, planning, thinking about the guests, and finding another way when something goes wrong. It is not a cooking lesson: the questions are about decisions, work and people, not about recipes. Being kind is how the chef does the job, never the job itself. The chef does not do the work of others: no repairs of a freezer or a stove. The people here talk the way people really talk, with short forms like I’m, don’t, it’s and we’ll. No quarrels at home, no secrets (what somebody tells the chef is never called a secret), no problems with friends that need solving.\n' +
    'IT MUST BE SAFE: nobody is hurt, ill or in danger, nobody gets cut or burned, there is no fire, no child is lost, and there are no bad people. Nothing scary. When somebody cannot eat something, it is left out completely, and the chef never tries it out on them. Food that was warm for too long is never sold. Nobody explains how to hold a knife or how to use a hot stove. No alcohol. Never say that food is bad for the body or makes people fat, and never talk about weight or diets. No religion, politics, brands, film or game characters.\n';
  // The child who plays is the head chef. A story that turns them into a guest is thrown away.
  var GUEST = /\byou(’re|'re| are) (a guest|the guest|a customer|the customer|ill|sick|hurt)\b|\byour (own )?(mom|mum|dad|parents?|teacher)\b/i;
  // What this job is about. Everything else, the safety check too, comes from career-story-base.js, which every job uses.
  var BASE = root.CareerStoryBase.create({
    // One finished story, so Gemini sees how the parts fit together. It never takes over what happens in it
    example: { start: {"title":"The Empty Chairs","facts":"The pasta is ready and tastes good. A big party of ten guests sits outside, because it is warm there. Nobody told the cooks. So the table inside is empty, and the pasta gets cold.","truth":"The ten guests are already here, but they sit outside in the garden.","issue":"The pasta is ready, but the table for ten guests is empty.","part":"The pasta tastes good, and there is enough of it.","left":"The big table is still empty, although the food is ready and gets cold.","first":"The pasta is ready, Chef. But nobody is sitting at the big table.","other":"They wanted to be here at 6:00, and it’s 6:10 already.","after":"So the pasta is good. But the table is still empty.","goals":["Find out where the ten guests are.","Get the food to them while it is warm.","Everybody eats, and the cooks know it earlier next time."]},
      rest: {"plan":"The chef finds out that the guests are already here and sit in the garden. The food has to go outside while it is warm, and that is a long way for one person. So the team carries it together. Then the chef makes sure that the kitchen hears about it earlier next time.","q1ask":"The pasta is ready, but the big table is empty. How do you find out why?","q1good1":{"say":"Ask Amara if she saw them","who":"Amara","mood":"surprised","line":"Ten people? They’re sitting in the garden, because it’s so warm!","you":"You asked Amara, because she had been at the door. So you found out where the guests were."},"q1good2":{"say":"Go and look outside","who":"Nico","mood":"surprised","line":"You found them! They’re all in the garden, and they’re hungry.","you":"You went to look, and you didn’t only wait. That’s how you found the guests."},"q1wrong":{"say":"Wait until they come","who":"Nico","mood":"worried","line":"Ten more minutes, and still nobody. The pasta is getting cold.","you":"You waited, but the guests didn’t know that the food was ready.","tip":"When something seems strange, go and find out why."},"q1fixAsk":"The table is still empty, and the pasta gets cold. What do you do?","q1fix1":{"say":"Ask who opened the door today","who":"Amara","mood":"surprised","line":"I did! Ten people came in, and they went to the garden.","you":"You asked the person who could know it. Then it was clear where the guests were."},"q1fix2":{"say":"Look for them in the garden","who":"Nico","mood":"happy","line":"There they are! They like it outside, because it’s so warm.","you":"You looked for the guests yourself and found them in the garden."},"q2ask":"The guests sit in the garden, and that’s far away. How does the pasta get there warm?","q2good1":{"say":"Everybody carries three plates","who":"Nico","mood":"happy","line":"We all went once, and every plate was still warm!","you":"You shared the way with your team. So all ten plates were there at the same time."},"q2good2":{"say":"Carry the big pot outside","who":"Amara","mood":"smile","line":"I took the plates, and Nico took the pot. It’s still warm!","you":"You took the whole pot outside. In the pot, the pasta stayed warm."},"q2wrong":{"say":"Let Nico carry it all","who":"Nico","mood":"worried","line":"I’ve been there five times now. The last plates are cold.","you":"Nico had to walk so often that the last plates got cold.","tip":"When there’s a lot to carry, share it."},"q2fixAsk":"Four guests still have no warm food. What do you do?","q2fix1":{"say":"Warm it up, and go together","who":"Amara","mood":"smile","line":"Two plates for each of us. Now everybody has warm pasta!","you":"You went together this time, and the food was warm."},"q2fix2":{"say":"Bring the pot to the garden","who":"Nico","mood":"happy","line":"That’s much easier! And it stays warm in there.","you":"You found an easier way than walking with every plate."},"q3ask":"All ten are eating now. What do you change, so the kitchen knows it earlier next time?","q3good1":{"say":"Hang up a board for the garden","who":"Amara","mood":"proud","line":"I’ll write down who sits outside. Then all of us can see it!","you":"You made a board that everybody can see. So nobody has to guess next time."},"q3good2":{"say":"One person tells the kitchen","who":"Amara","mood":"smile","line":"I’m at the door, so I’ll do it. I’ll tell you right away!","you":"You gave this job to one person. So everybody knows who does it."},"q3wrong":{"say":"Hope that they sit inside","who":"Nico","mood":"thinking","line":"But when it’s warm, they always go outside.","you":"You hoped that it wouldn’t happen again, but nothing had changed.","tip":"When something goes wrong, change one small thing for next time."},"q3fixAsk":"Tomorrow is a warm day too. What do you do, so everybody knows it in time?","q3fix1":{"say":"Write it on a board","who":"Amara","mood":"happy","line":"Good, then all of us can see it. I’ll start now!","you":"You found a simple way to tell everybody."},"q3fix2":{"say":"Ask Amara to tell us","who":"Amara","mood":"smile","line":"Sure! I see the guests first, so that’s easy for me.","you":"You asked the person who sees the guests first."},"more":"When something seems strange, go and find out why."} },
    stake: 'It is about the work of this kitchen or truck: if it gets done well, if the guests get what they need, or how the team works. ',
    who: 'chef', owl: 'Chef Marco', names: NAMES, people: 'cooks?|guests?|customers?|chef',
    our: 'our kitchen', here: 'in our kitchen', doNext: 'What will you do as the head chef?', last: 'for today', one: 'a person', One: 'The person', them: 'these people',
    act: 'ACTION. The reason is known, and the chef acts on it. The others begin to do their part.',
    danger: ' One exception: when it would bring a person into danger, it does not happen. Somebody in the story stops the chef in time and says why, and "answer" is "mistake".',
    story: 'the story is about people, their work and good food.', life: 'the child\'s own life', after: ' When the main problem is solved, it is the one last useful thing for today.',
    alone: function (age) { return (age === '6-8' ? '' : ' From the words alone nobody can tell which one is best.') + ' They are about the same length.'; },
    room: ROOM, things: THINGS, about: about, stranger: stranger, notPlayer: GUEST,
    start: function (g) { return HEADER + skillText(g.place, g.age) + CHEF; }
  });
  var MOST_LETTERS = 160, MOST_TURNS = BASE.MOST_TURNS, LANGUAGE = BASE.LANGUAGE, CLEAR = BASE.CLEAR, FACES = BASE.FACES;
  var clean = BASE.clean, has = BASE.has, faceFor = BASE.faceFor, sameWords = BASE.sameWords, ask = BASE.ask, dull = BASE.dull, storyPrompt = BASE.storyPrompt, checkStep = BASE.checkStep;

  function they(id) { var he = HE.indexOf(id) >= 0; return { he: he ? 'he' : 'she', his: he ? 'his' : 'her', him: he ? 'him' : 'her', His: he ? 'His' : 'Her' }; }
  function pickOne(list) { return list[Math.floor(Math.random() * list.length)]; }
  function skillText(place, age) { var s = skillSet(place, age); return 'THE SKILLS OF THIS STORY. They are fixed, and the whole story exists to practice them.\nMain skill: ' + s.main[0] + '. The chef ' + s.main[1] + '.\nMini skill 1: ' + s.mini[0][0] + '. The chef ' + s.mini[0][1] + '.\nMini skill 2: ' + s.mini[1][0] + '. The chef ' + s.mini[1][1] + '.\nNever name a skill in the story.\n'; }
  function about(id) { var k = root.KidventureKids.list.concat(root.KidventureKids.adults).filter(function (x) { return x.id === id; })[0]; return NAMES[id] + ' (' + they(id).he + ', ' + (JOBS[id] || (root.KidventureKids.list.indexOf(k) >= 0 ? 'a child' : 'a grown-up')) + ')'; }
  function stranger(text, cast) { return Object.keys(NAMES).some(function (id) { return cast.every(function (c) { return NAMES[c] !== NAMES[id]; }) && !/^(Mom|Dad|Grandma|Grandpa|Nurse)$/.test(NAMES[id]) && new RegExp('\\b' + NAMES[id] + '\\b').test(text); }); }
  // ---------------------------------------------------------------
  // NEW STORIES. The rooms, the people and everything to do with the hands are already there. Gemini only writes what happens.
  // ---------------------------------------------------------------
  var MAKE_MS = 20000;
  var COOKS = ['cookNico', 'cookAmara', 'cookKenji'];
  var KIDS = ['kai', 'zuri', 'mika', 'ravi', 'noor', 'finn', 'luna', 'diego', 'imani', 'bao', 'isla', 'malik', 'anya', 'tama', 'yara'];
  var BIG = ['grandma', 'nana', 'grandpa', 'dad', 'dadBald', 'dadBeard', 'mom', 'momCurly', 'momScarf', 'traveler1', 'traveler2', 'traveler3', 'traveler4', 'traveler5'];
  // Who can order a shake, and what they ask for (the same as in career-chef-rooms.js)
  var ORDERS = { bao: 'something cold and sweet that he can hold with one hand', grandpa: 'something with lots of fruit and without milk', yara: 'a chocolate smoothie bowl without nuts, to share with her brother', zuri: 'something cold with two kinds of fruit, in a cup to take along', luna: 'something sweet without milk', diego: 'a cold chocolate smoothie bowl, to share with his sister', nana: 'two kinds of fruit and no nuts', tama: 'something cold without milk, in a cup to take along' };
  // What the child can do with the hands. use = when a head chef does this, truth = what is fixed in the picture, did = what the child has done then
  var CAN = {
    soup: { job: 'Make the soup taste good.', act: 'soup', owl: 'A chef never guesses. Taste it first. Then add only what it needs.', use: 'a pot of soup that does not taste right yet. The chef tastes it, adds only what it needs and tastes again', truth: 'A pot of soup is on the stove, and it did not taste right.', did: 'The chef tasted the soup, changed it and tasted again. Now the soup is good.' },
    pizza: { job: 'Bake a pizza.', act: 'pizza', owl: 'Let’s bake one first. You decide what it looks like and what goes on it.', use: 'a pizza. The chef shapes the dough, puts on sauce, cheese and toppings, and bakes it', truth: 'There is dough, sauce, cheese and a hot oven.', did: 'The chef baked a pizza. It is golden and smells good.' },
    plate: { job: 'Make a beautiful dessert plate.', act: 'plate', owl: 'Make one plate first. Then all of us can see how it should look.', use: 'a dessert. The chef puts cake, sauce and fruit on a plate, so that it looks good', truth: 'There is cake, sauce and fruit for a dessert.', did: 'The chef made one beautiful dessert plate.' },
    jobs: { job: 'Give the six jobs to the three cooks.', act: 'jobs', task: {}, owl: 'Six jobs, and three cooks. The pictures show who is good at what.', use: 'an evening with a lot of work. Nico, Amara and Kenji are there, and the chef gives each of them jobs that they are good at', truth: 'It is evening in the dinner kitchen, and guests come at 7:00. Tacos are on the menu. Nico is good at the stove, Amara at cutting, and Kenji at mashing and washing.', did: 'The chef shared six jobs between Nico, Amara and Kenji, and now the food is ready.' },
    cook: { job: 'Cook three tacos and fill them.', act: 'cook', task: { orders: 3 }, owl: 'The first three guests want tacos. Listen to what they would like.', use: 'the first three guests, who want tacos. The chef warms the tortillas and fills them the way each guest likes it', truth: 'It is evening in the dinner kitchen, and tacos are on the menu. The first three guests are here.', did: 'The chef cooked three tacos, each one the way the guest wanted it.' },
    shake: { job: 'Make a shake for {P}.', act: 'shake', owl: 'First things first: {P} is waiting. Look at the order!', use: 'a guest who is waiting. {P} orders {ORDER}, and the chef makes a shake', truth: 'The ice cream truck stands at a lake. {P} is a guest and orders {ORDER}.', did: 'The chef made a shake for {P}: {ORDER}.' },
    pops: { job: 'Make two popsicles.', act: 'pops', owl: 'It’s a hot day. Let’s make popsicles with juice and real fruit.', use: 'a hot day. The chef makes two popsicles with juice and real fruit', truth: 'The ice cream truck stands at a lake, and it is a hot day. There is juice and fresh fruit for popsicles.', did: 'The chef made two popsicles with juice and real fruit, one for {P} and one for {C}.' }
  };
  var FITS = { taste: ['soup', 'pizza', 'plate'], dinner: ['jobs', 'cook'], truck: ['shake', 'pops', 'shake'] };
  var JOBS = { cookPaloma: 'a cook in the team of the chef', cookNico: 'a cook in the team, the fastest at the stove', cookAmara: 'a cook in the team, very good at cutting', cookKenji: 'a cook in the team, good at mashing and washing' };

  // Our own stories, for when Gemini has no start. {P} = the first person, {C} = the second
  var OWN = {
    taste: [
      { can: 'soup', title: 'Two Pots of Soup', says: ['confused', 'I made two pots of soup, Chef. I did the same with both, but one tastes different!'], c: 'I’d like the good one, please!', after: ['thinking', 'Now both pots taste good. But I still don’t know what was different.'],
        truth: 'Paloma used a big spoon for one pot and a small spoon for the other, and she did not notice it.', ask: 'Paloma did the same with both pots, but one was different. How do you find out why?', options: [
          ['Ask her to show you what she did', '{P}:surprised|Oh! I used the big spoon here and the small one there!', 'You let Paloma show you each step. That’s how you found the two spoons.'],
          ['Tell her to be more careful', '{P}:confused|But I was careful. What do I have to change?', 'Paloma was careful already. She still didn’t know what to change.', 'Look for the reason first. Then you know what to change.', 5],
          ['Put both pots together', '{P}:thinking|Then it’s one pot. But tomorrow it can happen again.', 'The soup was okay for today, but nobody knew why it was different.', 'Find out why it happened. Then it won’t happen again tomorrow.', 4]] },
      { can: 'pizza', title: 'Pizza for School', says: ['thinking', '30 children from a school come tomorrow, Chef. They want pizza.'], c: 'My friends and I can’t wait!', after: ['happy', 'This one looks great! Now I only need 29 more.'],
        truth: 'Some of the children cannot eat cheese, and nobody has asked the school about it yet.', ask: 'You have one good pizza, and 30 children come tomorrow. What do you do first?', options: [
          ['Ask what the children can’t eat', '{C}:happy|Good that you ask! Two of my friends can’t have cheese.', 'You asked before you baked. So there was something for every child.'],
          ['Bake 29 more just like this one', '{C}:worried|But two of my friends can’t have cheese. What do they eat?', 'You made the same pizza for everyone. Two children couldn’t eat it.', 'Before you make many, ask the people who it’s for.', 6],
          ['Let everyone bring their own food', '{C}:sad|But we wanted to eat pizza here with you.', 'The children were looking forward to your pizza.', 'When it’s a lot of work, plan it well. Don’t give up too fast.', 4]] },
      { can: 'plate', title: 'The Photo', says: ['worried', 'A photo of our dessert goes on the menu, Chef. But mine never looks good.'], c: 'I’m hungry! Is this the new dessert?', after: ['surprised', 'Yours looks so good! How do I learn that?'],
        truth: 'Paloma puts everything on at once and never looks at the plate in between.', ask: 'Paloma wants her plate to look good too. How do you help her?', options: [
          ['Watch how she does it', '{P}:surprised|You’re right, I put everything on at once! I’ll stop and look after each part.', 'You watched Paloma first. So you could tell her the one thing that helps.'],
          ['Make all the plates yourself', '{P}:sad|Then mine will never get better.', 'You did the work for Paloma, so she couldn’t learn it.', 'Show others how to do it, and let them try.', 5],
          ['Tell her that hers is fine', '{P}:confused|But I can see that something isn’t right.', 'You wanted to be nice, but Paloma knew that something was missing.', 'Say one thing that is good, and one thing that would help.', 4]] },
      { can: 'soup', title: 'Too Much Soup', says: ['surprised', 'I cooked soup for 50 people, Chef. But only 20 are coming!'], c: 'I’m one of the 20!', after: ['worried', 'It tastes good now. But what do we do with the soup for 30 more people?'],
        truth: 'There is a big swim race at the lake today, and the swimmers are cold and hungry. Only {C} knows about it.', ask: 'The soup is good, but there’s far too much of it. What do you do?', options: [
          ['Ask who else could need warm soup', '{C}:happy|The swimmers at the lake! They had a race, and they’re so cold.', 'You asked around, and so the soup went to people who really needed it.'],
          ['Pour the rest away', '{P}:sad|But I worked on it all morning, and it’s so good!', 'Good soup went away, and nobody had asked who could need it.', 'Before you throw something away, ask who could use it.', 6],
          ['Give everyone three bowls', '{C}:worried|Thank you, but I’m full after one!', 'The guests couldn’t eat that much soup.', 'Think about what people really need, not only about what you have.', 4]] }],
    dinner: [
      { can: 'jobs', title: 'The New Menu', says: ['worried', 'The new menu starts tonight, Chef. I’m not sure who does what.'], c: 'Me neither. And the guests come soon.', after: ['smile', 'That worked! But how do we know tomorrow who does what?'],
        truth: '{C} already drew a small plan on a piece of paper, but {he2} thought that nobody would want it.', ask: 'The team needs to know tomorrow who does what. What do you do?', options: [
          ['Ask the team for ideas', '{C}:proud|I drew a plan already! I wasn’t sure if you’d want it.', 'You asked your team, and somebody had a good plan already.'],
          ['Tell them they have to know it', '{P}:confused|But we do something new every day.', 'You wanted the team to just know it. But nobody had told them.', 'Find a way that everybody can see who does what.', 5],
          ['Do the hard jobs yourself', '{P}:worried|All of them? Then nobody talks to the guests.', 'You took too much work, and your team had nothing to do.', 'Share the work, and keep time for the things that only you can do.', 5]] },
      { can: 'cook', title: 'Waiting for the Food', says: ['worried', 'Some guests have been waiting for a long time, Chef. And three new ones just came in!'], c: 'I’m cooking as fast as I can.', after: ['thinking', 'Those three are happy. But the others were here first, and they saw it.'],
        truth: 'The guests who wait would like to know how long it takes. Nobody has told them.', ask: 'Some guests are still waiting, and they were here first. What do you do?', options: [
          ['Go to them and say how long it takes', '{P}:smile|That helped! Ten minutes are fine for them. They just wanted to know.', 'You told the guests the truth. So they knew how long they had to wait.'],
          ['Tell {C} to cook faster', '{C}:worried|Faster? Then I’ll make mistakes.', '{C} was fast already. The guests still didn’t know how long it takes.', 'When something takes time, tell people how long.', 5],
          ['Hope that they don’t say anything', '{P}:worried|One of them just asked me if we forgot them.', 'The guests thought that you had forgotten them.', 'Talk to people before they have to ask you.', 5]] },
      { can: 'jobs', title: 'The Same Job Again', says: ['sad', 'I always do the same thing every evening, Chef. It’s a bit boring.'], c: 'Really? I like my job.', after: ['thinking', 'Everything is ready. But I still did the same thing again.'],
        truth: '{P} would like to learn something from {C}, but did not know if {C} has time for it.', ask: '{P} does the same job every evening. What do you do about it?', options: [
          ['Ask what {P} would like to learn', '{P}:happy|What {C} does! I never knew if there was time for it.', 'You asked {P} what {he} wants. So you found something new for {him}.'],
          ['Say that every job is important', '{P}:sad|I know that. But I’d still like to try something else.', 'That was true, but it didn’t change anything for {P}.', 'Ask what somebody would like, before you give an answer.', 4],
          ['Trade all the jobs right now', '{C}:worried|Now? The guests are here, and nobody has practiced!', 'You wanted to help, but it was the wrong moment.', 'Plan a change for a quiet moment. Then there’s time to learn.', 5]] },
      { can: 'cook', title: 'The Good Idea', says: ['excited', 'I have an idea for a new taco, Chef! With mango and cheese!'], c: 'Mango and cheese? That sounds strange.', after: ['thinking', 'The guests liked these three. But what about my mango taco?'],
        truth: 'A guest at the door likes to try new things and asked {C} what is new today.', ask: '{P} wants to put a new taco on the menu, and {C} isn’t sure. What do you do?', options: [
          ['Make one, and let all of you try it', '{C}:surprised|Oh, it’s really good! A guest asked me what’s new today. Can I bring it?', 'You tried the idea first. So everybody could decide if it’s good.'],
          ['Put it on the menu right away', '{C}:worried|But nobody has tasted it yet. What if they don’t like it?', 'Nobody had tried it, and you wanted to sell it to all the guests.', 'Try a new idea in a small way first.', 5],
          ['Say no, because it sounds strange', '{P}:sad|But you haven’t even tried it.', 'You said no before you knew how it tastes.', 'Give a new idea a chance. A small test shows if it works.', 5]] }],
    truck: [
      { can: 'shake', title: 'The Long Line', says: ['thinking', 'Your line is so long today! Do I have to wait long?'], c: 'I’ve been here for 20 minutes already.', after: ['smile', 'Thank you! But look, now ten more people are waiting.'],
        truth: 'Most people in the line want the same thing: a strawberry shake. Nobody has asked them yet.', ask: 'Ten people are waiting now, and each shake takes some time. What do you do?', options: [
          ['Ask what everybody would like', '{C}:happy|Strawberry! And they want strawberry too. You can make many at once!', 'You asked the line first. So you could make one big shake for many people.'],
          ['Work faster and don’t talk', '{C}:worried|Careful, you almost forgot the lid!', 'You hurried, but the line was still long.', 'When there’s a lot to do, look for a smarter way.', 4],
          ['Send the last five people home', '{C}:sad|But they’ve been waiting in the sun!', 'Five people had waited for nothing.', 'Before you send people away, look for another way.', 6]] },
      { can: 'pops', title: 'Clouds over the Lake', says: ['worried', 'It’s getting cold and windy. I don’t think that I want something cold now.'], c: 'Me neither. I’m going home soon.', after: ['thinking', 'They taste good! But most of the others are leaving, because it’s so cold.'],
        truth: 'The people at the lake would like something warm to drink. There is cocoa and milk in the truck.', ask: 'It’s cold, and nobody wants ice cream anymore. What do you do?', options: [
          ['Ask what people would like now', '{C}:happy|Something warm! Do you have cocoa?', 'You asked what people need today. So you could sell something else.'],
          ['Make the popsicles cheaper', '{P}:thinking|That’s nice. But I’m still cold.', 'The price wasn’t the problem. It was too cold for popsicles.', 'Find out why people don’t want something. Then change the right thing.', 4],
          ['Call out louder', '{C}:surprised|I heard you. But I’m freezing!', 'You were louder, but people were still cold.', 'When something doesn’t work, try something different.', 4]] },
      { can: 'shake', fruits: ['strawberry'], title: 'No More Strawberries', says: ['excited', 'My friend told me about your strawberry shake. I came here just for that!'], c: 'I’d like that one too.', after: ['surprised', 'That was good! But my friend says that the strawberries are gone now.'],
        truth: 'A farm close to the lake has fresh raspberries, and {C} lives next to it.', ask: 'The strawberries are gone, and {C} wanted a shake too. What do you do?', options: [
          ['Ask {C} what else sounds good', '{C}:happy|Raspberries! I live next to a farm that has lots of them.', 'You asked {C}, and together you found something new.'],
          ['Say that it’s strawberry anyway', '{C}:cross|This isn’t strawberry! Why didn’t you say so?', 'You said something that wasn’t true, and {C} noticed it.', 'Tell people when something is gone. Then offer something else.', 7],
          ['Tell {C} to come back tomorrow', '{C}:sad|But I’m only here today.', '{C} went away with nothing, although you had other good things.', 'Say what people can have today, not only what is gone.', 5]] },
      { can: 'pops', title: 'The Birthday', says: ['surprised', 'Today is my birthday, and twelve friends are coming! Do you have enough for all of us?'], c: 'I’m one of the friends!', after: ['worried', 'These two are great! But we’re twelve, and they’re coming in one hour.'],
        truth: 'Popsicles need more than an hour to freeze, but shakes are ready right away. Two of the friends cannot have milk.', ask: 'Twelve friends come in one hour, and popsicles need longer. What do you do?', options: [
          ['Offer shakes, and ask what they like', '{C}:happy|Shakes are great! Two of us can’t have milk, though.', 'You found something that is ready in time, and you asked what the friends need.'],
          ['Say that the popsicles will be ready', '{P}:worried|They’re still soft! And everybody is here now.', 'You promised something that wasn’t possible.', 'Say honestly what works in time, and offer something else.', 6],
          ['Give them two popsicles to share', '{C}:confused|Two popsicles for twelve people?', 'Two popsicles weren’t enough for twelve friends.', 'Count how many people come. Then look for a way for all of them.', 4]] }]
  };

  function mine() { try { return JSON.parse(root.localStorage.getItem('kidventure-chef-stories')) || []; } catch (e) { return []; } }
  var used = mine(), newest = []; if (!Array.isArray(used)) used = [];
  function remember(name, can) { used = used.concat(name + '|' + can).slice(-14); try { root.localStorage.setItem('kidventure-chef-stories', JSON.stringify(used)); } catch (e) { /* private window */ } }
  function lastCan() { return String(used[used.length - 1] || '').split('|')[1]; }
  function pickOne(list) { return list[Math.floor(Math.random() * list.length)]; }
  function few(list, n) { return mix(list.slice()).slice(0, n); }
  // Who is in the story, and what is different this time. The room itself stays the same.
  function newPlot(place, can) {
    can = can || pickOne(FITS[place].filter(function (c, i, l) { return c !== lastCan() || l.every(function (x) { return x === c; }); }));
    var plot = { can: can }, cast;
    if (place === 'taste') cast = ['cookPaloma', pickOne(Math.random() < 0.6 ? KIDS : BIG)];
    if (place === 'dinner') cast = few(COOKS, 2);
    if (place === 'truck') { do { cast = [pickOne(can === 'shake' ? Object.keys(ORDERS) : KIDS), pickOne(Math.random() < 0.6 ? KIDS : BIG)]; } while (NAMES[cast[0]] === NAMES[cast[1]]); }
    plot.cast = cast; return plot;
  }
  // The names and the fixed things in our own sentences
  function filler(plot) {
    var P = plot.cast[0], C = plot.cast[1], w = they(P), map = { P: NAMES[P], C: NAMES[C], he: w.he, his: w.his, him: w.him, he2: they(C).he, ORDER: ORDERS[P] || '' };
    return function (t) { return String(t).replace(/\{(P|C|he2|he|his|him|ORDER)\}/g, function (x, k) { return map[k]; }); };
  }
  // From a start (ours or Gemini's) to a story that the game can play. It has the same form as a ready story.
  function toPart(s, place, age, plot) {
    var P = plot.cast[0], C = plot.cast[1], can = CAN[plot.can], fill = filler(plot), moods = {};
    function line(t) { var cut = t.indexOf('|'), a = t.slice(0, cut).split(':'), id = { '{P}': P, '{C}': C }[a[0]] || a[0]; return id + ':' + a[1] + '|' + fill(t.slice(cut + 1)); }
    var lines = [['teacher', '{P} wants to talk to you. Tap {P}!', 'smile'], [P, s.says[1], s.says[0]]].concat(s.c ? [[C, s.c, s.cMood || 'thinking']] : []).concat([['teacher', can.owl, 'smile']]).map(function (l) { return [l[0], fill(l[1]), l[2]]; });
    var everybody = place === 'dinner' ? COOKS : plot.cast;
    everybody.forEach(function (id) { moods[id] = id === P ? s.says[0] : id === C ? 'thinking' : 'smile'; });
    var task = Object.assign({}, can.task); if (s.fruits) task.fruits = s.fruits; if (plot.can === 'shake') task.people = [P]; if (plot.can === 'pops') task.kids = [P, C];
    var facts = [fill(can.truth), fill(s.facts || lines.filter(function (l) { return l[0] !== 'teacher'; }).map(function (l) { return NAMES[l[0]] + ' says: ' + l[1]; }).join(' '))];
    return {
      title: s.title, can: plot.can, keyed: false, main: s.issue ? fill(s.issue) : '', left: s.left ? fill(s.left) : '', truth: fill(s.truth), facts: facts.join(' '), did: fill(can.did), goals: s.goals || ['Find out what is really going on.', 'Decide what to do about it.', 'Make sure that it works for the people whom it touches.'], cast: plot.cast, own: s.options ? 'q1' : '', askFirst: false,
      words: { start: lines.map(function (l) { return [l[0], l[1]]; }), job: fill(can.job), after: [P + ':' + s.after[0] + '|' + fill(s.after[1])], first: 'q1', acts: {}, close: 'teacher:smile|Let’s look at what you did.', more: 'Before you decide, ask one more question. It helps at home and at school too.',
        q: { q1: { ask: s.ask ? fill(s.ask) : '', options: (s.options || []).map(function (o) { var c = { say: fill(o[0]), then: [line(o[1])], next: 'ai' }; if (o[3]) { c.tricky = fill(o[2]); c.tip = fill(o[3]); c.hurt = o[4]; } else { c.well = fill(o[2]); c.helped = 4; } return c; }) } } },
      stage: { act: can.act, task: task, keys: ['all'], dress: {}, people: everybody, beats: lines.map(function (l, i) { return { light: l[0] === 'teacher' ? (i ? '' : P) : l[0], mood: l[2], people: i ? undefined : moods }; }) },
      scene: {}, skills: skillSet(place, age)
    };
  }
  // Our own start, made the same way as the ones from Gemini
  // Our own start, in the form of a start by Gemini, so the rest can be written for it too
  function begunBy(made, prompt, age) {
    return { prompt: prompt, age: age, cast: made.cast, waits: Boolean(made.askFirst), data: { title: made.title, facts: made.facts, truth: made.truth, left: 'What is still open is the reason behind it, and what is good from now on.', start: made.words.start.map(function (l) { return (NAMES[l[0]] || 'The owl') + ': ' + l[1]; }), after: made.words.after[0].split('|')[1] } };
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
    var fill = filler(plot), P = NAMES[plot.cast[0]], C = NAMES[plot.cast[1]], names = plot.cast.map(function (id) { return NAMES[id]; }), most = { '6-8': 10, '9-10': 15, '11-12': 20 }[age], can = CAN[plot.can];
    return HEADER + 'WRITE THE START OF A NEW STORY.\n\n' + skillText(place, age) + CHEF +
      '\nMake up any everyday problem at work that a real head chef can have in ' + ROOM[place] + ', as long as the child needs these three skills to solve it. Choose what is going on, how it began, and what matters to each person today. It is small, and a child who has never been in a restaurant kitchen understands it. The simpler the story, the better.\n' +
      (used.length ? 'STORIES THAT WERE PLAYED ALREADY: ' + used.map(function (u) { return u.split('|')[0]; }).concat(newest).slice(-16).join(' / ') + '. This one must be a really different story: another problem, another reason, another question behind it.\n' : '') +
      '\nWHO IS IN THE STORY: ' + plot.cast.map(about).join(', and ') + '. And Chef Marco. No other names of people or places, and nobody else comes in.\n' +
      'THIS IS FIXED, because the picture shows it: ' + fill(can.truth) + (place === 'dinner' ? ' Nico, Amara and Kenji all stand in the kitchen.' : '') + '\n' +
      'RIGHT AFTER THE START THE CHILD DOES THIS WITH THE HANDS: "' + fill(can.job) + '" It is for ' + fill(can.use) + '. What the people say in the start must lead to it, but nobody says yet what the child will find there. Chef Marco explains it himself with these words: ' + JSON.stringify(fill(can.owl)) + '\n' +
      'WHEN THE CHILD IS FINISHED: ' + fill(can.did) + ' That work is done then and never comes up again. So the problem of the story must never be that this work is hard, late, too much or not done yet. The problem is something else that touches the people or the work here, it is there before this work, and it is just as open after it.\n' +
      '\nFILL IN THESE FIELDS IN THIS ORDER. Each one follows from the ones before it, and they never disagree.\n' +
      'title: 2 to 4 words.\n' +
      'facts: 2 or 3 sentences for yourself. What really happened: what is wrong, how it began, and what each person wants today. It includes what is fixed. What is fixed stays the cause of what is fixed. One small reason explains what the people do about it or need because of it, and it could really happen. The chef finds this step by step.\n' +
      'truth: that small reason, in one sentence. It is why a person here does, needs or believes something. It is not a secret: nobody has asked about it yet. It is never one of the fixed things. It changes what the chef should do, and the child can find it out by using the main skill.\n' +
      'issue: the problem as everyone can see it, in one plain sentence, as short as LANGUAGE says. A child who hears only this sentence can say what the problem is and whom it touches. It does not tell the cause, and it does not tell what the child will find in the activity.\n' + BASE.LEFT +
      'first: what ' + P + ' says to the chef first. It says the issue in ' + P + '\'s own words, so that a child knows at once what is going on.\nfirstMood: one of worried, thinking, confused, surprised, sad. Someone with a problem never smiles.\n' +
      'other: what ' + C + ' says then. One thing that the chef did not know, or what ' + C + ' needs.\n' +
      'after: what ' + P + ' says when the job is done. It says in plain words what is known now. The work with the hands went well, and nobody says that it was bad. The line leads to "left", which is about people or the work, and the cooking has not solved it.\nafterMood: smile, thinking, worried or surprised.\n' +
      'goals: 3 short steps towards "left" that the chef should reach after the work with the hands. None of them does that work again. In order: what gets found out about it, what gets decided or done about it, and what shows that it is solved. After each one the story is in a new place. The first needs the main skill, the others need the mini skills.\n' +
      BASE.EXAMPLE + '\n' + BASE.WHOLE + CLEAR + 'LANGUAGE: ' + LANGUAGE[age] + '\nEach line is at most ' + most + ' words' + ', and the line of one person never repeats what somebody else said. Words that only cooks know are explained or left out. People use short forms, the way people really talk: I\'m, don\'t, it\'s, we\'ll. No emojis. No exclamation marks unless someone is really excited. They call the player "Chef" once at most, and "you" is never used like a name.\n' +
      '\nReturn only JSON in this form:\n{"title":"","facts":"","truth":"","issue":"","part":"","left":"","first":"","firstMood":"","other":"","after":"","afterMood":"","goals":["","",""]}';
  }
  // Gives back a story that can be played, or null
  // Nobody speaks about themselves by name
  function amiss(d, plot) {
    function own(x, id) { return NAMES[id] && new RegExp('\\b' + NAMES[id].replace('.', '\\.') + '\\b').test(String(x || '').replace(/\b(this is|I am|I’m|I'm) [A-Z]\w+/gi, '')); }
    if (own(d.first, plot.cast[0]) || own(d.after, plot.cast[0])) return NAMES[plot.cast[0]] + ' says "first" and "after", and does not speak about themselves by name: people say "I" and "my".';
    if (own(d.other, plot.cast[1])) return NAMES[plot.cast[1]] + ' says "other", and does not speak about themselves by name: people say "I" and "my".';
    return '';
  }
  function checkStart(d, place, age, plot) {
    if (!d || typeof d !== 'object' || amiss(d, plot)) return null;
    var long = age === '6-8' ? 110 : 170, s = { title: clean(d.title, 40).replace(/[."“”]/g, ''), facts: clean(d.facts, 500), truth: clean(d.truth, 240), left: clean(d.left, 220), issue: clean(d.issue, 190), goals: (Array.isArray(d.goals) ? d.goals : []).map(function (g) { return clean(g, 160); }).filter(Boolean).slice(0, 3) }, bad = false;
    function say(x, most) { var t = clean(x, most || long).replace(/^["“”']+|["“”']+$/g, ''); if (!t || /…$/.test(t) || /[{}]/.test(t) || stranger(t, plot.cast) || GUEST.test(t)) bad = true; return t; }
    function one(x, list, or) { x = String(x || '').toLowerCase().trim(); return list.indexOf(x) >= 0 ? x : or; }
    function three(list, each) { list = Array.isArray(list) ? list.slice(0, 3) : []; if (list.length < 3) bad = true; return list.map(each); }
    var first = say(d.first); s.says = [one(d.firstMood, ['worried', 'thinking', 'confused', 'surprised', 'sad'], 'worried'), first];
    s.c = say(d.other).replace(new RegExp('^(hello|hi)?[,! ]*(chef)?[,!. ]*this is ' + NAMES[plot.cast[1]] + '[^.!?]*[.!?] *', 'i'), ''); if (!s.c) bad = true; s.cMood = faceFor(s.c, 'thinking');
    var a = say(d.after); s.after = [faceFor(a, one(d.afterMood, ['smile', 'thinking', 'worried', 'surprised', 'happy'], 'thinking')), a];
    // Two people never say the same sentence, and nobody takes the owl's words
    var said = [filler(plot)(CAN[plot.can].owl), s.says[1], s.c, a].map(function (t) { return t.toLowerCase().replace(/[^a-z ]/g, ''); });
    if (said.some(function (t, i) { return said.indexOf(t) !== i; })) bad = true;
    if (bad || !s.title || !s.facts || !s.truth || s.goals.length < 3) return null;
    return s;
  }

  var LEVELS = { yes: 'you’ve got it', partly: 'you’re getting there', 'not yet': 'let’s keep trying' };
  var Listener = root.SpeechRecognition || root.webkitSpeechRecognition;
  var running = null;
  function stop() { if (running) running.end(); running = null; }

  function start(box, options) {
    stop();
    var o = options, T = root.ChefScenes, scene = null, game = null, alive = true, ear = null, age = /^(9-10|11-12)$/.test(o.age) ? o.age : '6-8';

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
    function whole(mood) { return T.teacherFace(mood || 'smile'); }
    // Everybody who is talking, with their words in a bubble
    function talk(list) {
      return '<div class="story-talk' + (list.length > 1 ? ' is-more' : '') + '">' + list.map(function (l) {
        return '<div class="story-owl' + (l.who === 'teacher' ? '' : ' is-child') + '">' + (l.who === 'teacher' ? whole(l.mood) : child(l.who, l.mood)) + '<div class="story-bubble"><b>' + (NAMES[l.who] || 'Chef Marco') + '</b>' + l.words.map(function (w) { return '<p>' + safe(w) + '</p>'; }).join('') + '</div></div>';
      }).join('') + '</div>';
    }
    function child(who, mood, arms) { // the same pose and the same clothes as in the big picture
      return '<svg viewBox="-134 -162 320 388" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">' + root.ChefRooms.person(who, mood || 'smile', arms || (/happy|excited|proud/.test(mood) ? 'cheer' : 'down'), true) + '</svg>'; // the whole person, dressed as in the picture
    }
    function read(list) { return list.reduce(function (all, l) { return all.concat(l.words); }, []); }

    function door() {
      closeScene();
      frame('Back to Jobs', 'select', '<h1>Welcome to Marco’s Kitchen!</h1><p>The whole team is waiting for you, Chef.</p><button type="button" class="button button-yellow button-large" data-open>Open the doors</button>', true);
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
        '<div class="story-hello">' + whole('happy') + '<div><h1>Where should we start?</h1><p>You’re the head chef today! I’m Chef Marco, your helper. Pick a place.</p></div></div>' +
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
      div.querySelectorAll('[tabindex],[role],[data-tap],[data-thing]').forEach(function (t) { ['tabindex', 'role', 'data-tap', 'data-thing', 'aria-label', 'style'].forEach(function (a) { t.removeAttribute(a); }); t.classList.remove('scene-tap'); });
      return div.innerHTML;
    }

    function room(id, again, made) {
      closeScene();
      var me = game = { place: id, phase: again ? 'act' : 'show', page: 0, job: '', did: {}, dress: Object.assign({}, (made || part(id, age)).stage.dress.start), made: made || null, now: null, past: [], log: [], known: [], offered: [], line: null, draft: '', busy: '', stuck: null, ahead: null, result: null, inside: false, problem: '' };
      frame('Other rooms', 'rooms', '');
      scene = T.play($('.story-stage'), id, {
        age: age, names: NAMES, fresh: made ? made.scene : null, side: function () { return $('.story-side'); },
        onDone: function (result) { me.result = result; },
        onPanel: function (panel) { if (game !== me || me.phase !== 'act' && me.phase !== 'fun') return; me.panel = panel; hush(); show(); },
        onFun: function (name) { if (!me.busy && (me.phase === 'show' || me.phase === 'story' || me.phase === 'free')) startFun(me, name); }
      });
      if (again) scene.act(P(me).stage.act, P(me).stage.task); else if (!made || made.title) show(); // while a story is being written, create() shows it
    
    }

    // Some people are asked first, before the head chef treats them
    function askFirst(me) {
      inTime(me);
      me.phase = 'story'; scene.close('case');
      if (me.made.own) { me.now = { list: [] }; enterStep(me, [me.made.words.start[1][0] + ':' + me.made.words.start[1][2] + '|' + me.made.words.start[1][1]], 'q1', 'thinking'); } else { me.now = { ask: '', options: [] }; onward(me); }
    }
    // The child is done with the activity. What they did there decides how the story starts.
    function begin(me) {
      me.key = me.result.key; var p = P(me), line = p.words.after[Math.max(0, p.stage.keys.indexOf(me.result.key))];
      hush(); me.phase = 'story'; me.steps = me.chat = null; inTime(me);
      scene.close(p.stage.act);
      me.plan = ((p.words.begin || {})[me.result.key] || [p.words.first]).slice(); // who still needs help comes first
      enterStep(me, [line], me.plan[0], 'smile');
      if (me.made && !me.made.own) { me.now.next = true; if (!me.ahead) ahead(me); show(); }
      root.scrollTo({ top: 0, behavior: 'instant' });
    }
    // One step: what somebody says, and then the next question
    // The other jobs that the child does with the hands come in the middle of the story
    function startJob(me, id) { hush(); me.aside = null; me.steps = me.chat = null; me.line = []; me.phase = 'act'; me.job = id; me.result = null; root.scrollTo({ top: 0, behavior: 'instant' }); scene.act('task', P(me).words.acts[id]); if (me.made) { me.handsOn = true; ahead(me); } }
    function endJob(me) { var id = me.job; hush(); me.steps = me.chat = null; me.did[id] = true; me.phase = 'story'; scene.close('task'); if (P(me).words.acts[id].shows) scene.show(P(me).words.acts[id].shows); enterStep(me, [P(me).words.acts[id].after], id, 'smile'); root.scrollTo({ top: 0, behavior: 'instant' }); }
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
      me.log.push({ question: me.now.ask, choice: c.say, typed: Boolean(typed), ready: true, kind: c.tricky ? 'mistake' : 'helps', reply: spoken(c.then).map(function (l) { return (NAMES[l.who] || 'Chef Marco') + ' said: ' + l.words.join(' '); }).join(' ') });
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
    // SKIP STORY. The child can look around in the room and pick any activity. The story waits where it was
    var SKIP = '<button type="button" class="button button-white button-small" data-skip>Skip story</button>';
    var MAIN = { soup: 'Cook the soup', pizza: 'Bake a pizza', modelPlate: 'Make the dessert', jobs: 'Give out the jobs', lastCheck: 'Check the plates', keepIt: 'Check the food', newCone: 'Build a new cone', roadMap: 'Find another way', askLine: 'Ask the line' };
    function skip(me) { hush(); quiet(); me.free = { phase: me.phase, job: me.job, shown: me.shown }; me.phase = 'free'; me.panel = null; me.result = null; scene.free(true); root.scrollTo({ top: 0, behavior: 'instant' }); show(); }
    function unskip(me) {
      var f = me.free; hush(); quiet(); me.free = null; me.phase = f.phase; me.job = f.job; me.panel = null; me.result = null; scene.free(false); root.scrollTo({ top: 0, behavior: 'instant' });
      if (f.phase === 'act') { if (f.job) scene.act('task', P(me).words.acts[f.job]); else scene.act(P(me).stage.act, P(me).stage.task); return; } // an activity starts again
      if (f.phase === 'show') me.lit = -1;
      show();
    }
    function freeRoom(me, side) {
      var p = part(me.place, age), jobs = [{ title: MAIN[p.stage.act], type: p.stage.act, task: p.stage.task }].concat(Object.keys(p.words.acts).map(function (k) { return Object.assign({ id: k }, p.words.acts[k]); })), ready = me.finished || {}, list = [{ who: 'teacher', mood: 'smile', words: [jobs.some(function (j) { return ready[j.type]; }) ? 'A check mark means you’ve already done it. Pick something else, tap something in the room, or go back to the story.' : 'Look around! Tap something in the room, or pick what you want to do.'] }];
      side.innerHTML = talk(list) + '<div class="story-choices">' + jobs.map(function (j, i) { return '<button type="button" class="story-choice" data-try="' + i + '">' + safe(j.title) + '</button>'; }).join('') + '</div>' + tools((root.speechSynthesis ? READ : '') + '<button type="button" class="button button-white button-small" data-unskip>Back to the story</button>');
      side.querySelectorAll('[data-try]').forEach(function (b) { b.onclick = function () { var j = jobs[+b.getAttribute('data-try')]; startFun(me, j.type, j); }; });
      $('[data-unskip]').onclick = function () { unskip(me); };
      if ($('[data-read]')) $('[data-read]').onclick = function () { say(read(list).concat(jobs.map(function (j) { return j.title; }))); };
    }
    box.addEventListener('click', function (e) { if (e.target.closest('[data-skip]') && game && !game.free && !game.busy) skip(game); });
    // Two things in every room are just for fun. The story waits until the child comes back
    function startFun(me, name, job) { hush(); quiet(); me.before = me.phase; me.phase = 'fun'; me.panel = null; me.result = null; me.trying = job || null; root.scrollTo({ top: 0, behavior: 'instant' }); if (job) scene.act('task', job); else scene.open(name); }
    // The story can go on right after a task that the child picked, unless the story is already past it
    function canJoin(me) { var j = me.trying; return me.free && j && me.panel && me.panel.end && !me.made && !(me.now && me.now.done) && (j.id ? !me.did[j.id] : !me.now); }
    function join(me) {
      var j = me.trying, r = me.result || me.panel.end, p = P(me); hush(); quiet(); (me.finished = me.finished || {})[j.type] = true; scene.join(); me.free = null; me.trying = null; me.phase = 'act'; me.panel = null; me.result = r; me.job = j.id || '';
      if (!j.id) { begin(me); return; }
      if (!me.now) { me.key = p.stage.keys[0]; me.plan = ((p.words.begin || {})[me.key] || [p.words.first]).slice(); me.now = { list: [] }; }
      endJob(me);
    }
    function endFun(me) { hush(); if (me.trying && me.panel && me.panel.end) (me.finished = me.finished || {})[me.trying.type] = true; me.trying = null; me.phase = me.before; me.panel = null; root.scrollTo({ top: 0, behavior: 'instant' }); scene.back(); show(); }
    // The words, the things to do and the buttons of an activity
    function panel(me, side, end) {
      var p = me.panel, low = ''; if (!p) return;
      if (me.phase === 'fun' && me.free && !p.next && !p.undo && !p.end) { low = end.replace('class="button ', 'class="button button-small '); end = ''; }
      side.innerHTML = p.html + (p.choices ? '<div class="story-choices">' + p.choices.map(function (c, i) { return '<button type="button" class="story-choice" data-pick="' + i + '">' + safe(c.word) + '</button>'; }).join('') + '</div>' : '') + '<div class="story-end chef-end">' + (me.phase === 'fun' ? (p.next ? '<button type="button" class="button button-yellow" data-intro>' + p.next.word + '</button>' : '') + (p.undo ? scene.undoArt(p.undo) : '') + end : (me.result && !p.more ? end + (p.undo ? scene.undoArt(p.undo) : '') + (p.next ? '<button type="button" class="button button-yellow" data-intro>' + p.next.word + '</button>' : '').replace('button-yellow', 'button-white') : (p.next ? '<button type="button" class="button button-yellow" data-intro>' + p.next.word + '</button>' : '') + (p.undo ? scene.undoArt(p.undo) : '') + end)) + '</div>' + tools((root.speechSynthesis ? READ : '') + (me.phase === 'act' && !me.result ? SKIP : low) + (p.hint && (!p.end || me.phase === 'fun') ? scene.hint() : ''));
      side.querySelectorAll('[data-go]').forEach(function (b) { b.onclick = function () { var go = b.getAttribute('data-go'); if (go === 'hint') scene.help(); else if (go === 'undo' || go === 'less') scene.undo(go); }; });
      side.querySelectorAll('[data-pick]').forEach(function (b) { b.onclick = function () { hush(); p.choices[+b.getAttribute('data-pick')].go(); }; }); // a question with answers
      var on = $('[data-intro]'); if (on) on.onclick = function (e) { hush(); p.next.go(); on = $('[data-intro]'); if (on && !e.detail) on.focus(); }; // with the keyboard the button keeps the focus
      if ($('[data-read]')) $('[data-read]').onclick = function () { say([].map.call(side.querySelectorAll('.story-bubble p, .todo li'), function (x) { return x.textContent; })); };
      if (p.after) p.after(side);
    }
    function show() {
      var me = game, side = $('.story-side'); if (!me || !side) return;
      side.classList.remove('can-hover'); scene.fun(!me.busy && !me.stuck && (me.phase === 'story' || me.phase === 'free')); // not while somebody still explains

      if (me.busy) { busy(me, side); return; }
      if (me.stuck) { stuck(me, side); return; }
      if (me.phase === 'free') { freeRoom(me, side); return; }
      if (me.phase === 'fun' && canJoin(me)) {
        panel(me, side, '<button type="button" class="button button-yellow" data-join>Go on with the story</button><button type="button" class="button button-white" data-story>Look around</button>');
        if ($('[data-story]')) $('[data-story]').onclick = function () { endFun(me); }; if ($('[data-join]')) $('[data-join]').onclick = function () { join(me); }; return;
      }
      if (me.phase === 'fun') { panel(me, side, '<button type="button" class="button ' + (me.panel && me.panel.end ? 'button-yellow' : 'button-white') + '" data-story>' + (me.free ? 'Back to the room' : 'Back to the story') + '</button>'); if ($('[data-story]')) $('[data-story]').onclick = function () { endFun(me); }; return; }
      if (me.phase === 'act') { activity(me, side); return; }
      if (me.phase === 'show') { intro(me, side); return; }
      var s = me.now;
      if (s.done) { ending(me, side); return; }
      if (s.lead) { nextPage(me, side, s.list, function () { lead(me); }); return; }
      if (s.next && me.writing && me.whole !== null) { onward(me); return; } // the question comes right with this line
      if (s.next) { nextPage(me, side, s.list, function () { onward(me); }); return; }
      if (s.job) {
        side.innerHTML = talk(s.list) + '<button type="button" class="button button-yellow" data-job>' + safe(P(me).words.acts[s.job].title) + '</button>' + tools((root.speechSynthesis ? READ : '') + (mayStop(me) ? '<button type="button" class="button button-white button-small" data-end>End story</button>' : SKIP));
        $('[data-job]').onclick = function () { startJob(me, s.job); };
        if ($('[data-end]')) $('[data-end]').onclick = endNow;
        if ($('[data-read]')) $('[data-read]').onclick = function () { say(read(s.list)); };
        return;
      }
      side.innerHTML = talk(s.list) + '<h1>' + safe(s.ask) + '</h1>' +
        '<div class="story-choices">' + s.options.map(function (c, i) { return '<button type="button" class="story-choice" data-choice="' + i + '">' + safe(c.say) + '</button>'; }).join('') + '</div>' +
        ideaForm(me) +
        tools((root.speechSynthesis ? READ : '') + (mayStop(me) ? '<button type="button" class="button button-white button-small" data-end>End story</button>' : SKIP));
      box.querySelectorAll('[data-choice]').forEach(function (b) { b.onclick = function () { var c = s.options[+b.getAttribute('data-choice')]; if (c.then) answer(c); else idea(me, c.say, false); }; });
      ideaWorks(me, function (text) { idea(me, text, true); });
      if ($('[data-end]')) $('[data-end]').onclick = endNow;
      if ($('[data-read]')) $('[data-read]').onclick = function () { say(read(s.list).concat(s.ask, s.options.map(function (c) { return c.say; }))); };
    }

    // Only somebody talking, and a Next button
    function nextPage(me, side, list, run) {
      side.innerHTML = talk(list) + '<button type="button" class="button button-yellow" data-on>Next</button>' + tools((root.speechSynthesis ? READ : '') + (mayStop(me) && me.phase === 'story' ? '<button type="button" class="button button-white button-small" data-end>End story</button>' : SKIP));
      $('[data-on]').onclick = function () { hush(); root.scrollTo({ top: 0, behavior: 'instant' }); run(); };
      if ($('[data-end]')) $('[data-end]').onclick = endNow;
      if ($('[data-read]')) $('[data-read]').onclick = function () { say(read(list)); };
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
        tools((root.speechSynthesis ? READ : '') + (at ? '<button type="button" class="button button-white button-small" data-before>Back</button>' : '') + SKIP);
      if (at) { $('[data-next]').onclick = function () { go(at + 1); }; $('[data-before]').onclick = function () { go(at - 1); }; }
      if (me.lit !== at) {
        me.lit = at;
        var people = {}, start = plan.beats[0].people;
        Object.keys(start).forEach(function (who) { people[who] = Object.assign({ mood: start[who], arms: undefined, wear: undefined, away: false }, me.dress[who]); });
        if (at && people[line[0]]) { people[line[0]].mood = beat.mood; if (beat.arms) people[line[0]].arms = beat.arms; }
        people.teacher = { mood: line[0] === 'teacher' ? beat.mood || 'smile' : 'thinking' };
        scene.explain({ people: people, view: 'room', light: beat.light ? ['person-' + beat.light] : [], tapWho: at ? '' : beat.light, act: p.stage.act }, function () { go(1); });
      }
      if ($('[data-read]')) $('[data-read]').onclick = function () { say(read(list)); };
    }

    // The activity: the picture is live, and next to it is what to do. The button comes when the child is done
    function activity(me, side) {
      var more = me.panel && me.panel.more; panel(me, side, me.result ? '<button type="button" class="button ' + (more ? 'button-white' : 'button-yellow') + '" data-done="' + safe(me.result.key) + '">' + (more ? 'Back to the story' : 'Next') + '</button>' : '');
      if ($('[data-done]')) $('[data-done]').onclick = function () { if (me.job) endJob(me); else begin(me); };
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
      var p = part(me.place, age), main = ((p.words.begin || {})[me.key] || [p.words.first]).slice(0, 1), done = Object.keys(me.did).map(function (id) { return p.words.acts[id].job; });
      Object.keys(p.words.q).forEach(function (k) { p.words.q[k].options.forEach(function (c) { if (c.well && p.words.q[c.next] && main.indexOf(c.next) < 0) main.push(c.next); }); });
      var real = TRUE[me.place][age]; return { ready: true, cast: real.cast || p.stage.people, words: { start: p.words.start, after: [], job: p.words.job }, facts: real.facts, did: [typeof real.did === 'string' ? real.did : real.did[me.key]].concat(done).join(' '),
        truth: 'These are the questions of this story, in order: ' + main.map(function (k) { return p.words.q[k].ask; }).join(' '), goals: ['Find out what is really going on.', 'Decide what to do about it.', 'Make sure that it works for the people whom it touches.'] };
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
          if (step && again && step.kind === 'unkind' && step.who === 'teacher') weak = 'After something unkind, the person it touches speaks, not Chef Marco.';
          if (weak) return one(false, weak, step);
          return { step: step || first || null, why: r.ok ? '' : String(r.error || '') };
        });
      }
      return one(true);
    }
    // While we wait: Chef Marco thinks, and three dots move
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
        me.log.push({ question: me.now.ask, choice: text, typed: typed, kind: s.kind, reply: (NAMES[s.who] || 'Chef Marco') + ' said: ' + s.says });
        if (root.CareerSounds && /mistake|unkind/.test(s.kind)) root.CareerSounds.play('oops'); // this answer didn't help
        if (tooMean(me)) { takeOver(me, s); return; }
        if (waitsForJob(me) && (s.kind !== 'mistake' && s.kind !== 'unkind' || me.log.filter(function (l) { return !l.off; }).length > 3)) { if (s.fact) me.known.push(s.fact); toJob(me, { who: s.who, mood: s.mood, words: [s.says] }); return; }
        if (last) finishAI(me, s); else goOn(me, s);
      });
    }
    // Now the head chef knows enough: the treatment comes, with the hands
    function waitsForJob(me) { return Boolean(me.made && me.made.askFirst && !me.did.job); }
    function toJob(me, line) {
      var job = me.made.words.acts.job, all = { teacher: { mood: 'smile' } }; me.page = 0; me.problem = ''; me.draft = '';
      me.now = { list: (line.who === 'teacher' ? [] : [line]).concat({ who: 'teacher', mood: 'smile', words: [job.owl] }), job: 'job', ask: '', options: [], done: false };
      if (line.who !== 'teacher') all[line.who] = Object.assign({ mood: line.mood }, me.dress[line.who]);
      scene.change({ people: all }); show();
    }
    // Three times in a row unkind or dangerous to somebody: then Chef Marco looks after the person, and the story ends.
    // An honest mistake does not count, and a silly answer that has nothing to do with the story does not count either.
    function tooMean(me) {
      var last = me.log.filter(function (l) { return !/^(off|real|private|help|unsure)$/.test(l.kind || ''); }).slice(-3);
      return last.length === 3 && last.every(function (l) { return /^(unkind|unsafe)$/.test(l.kind); });
    }
    function takeOver(me, s) {
      var who = s && s.who !== 'teacher' ? s.who : info(me).cast[0], name = NAMES[who], good = me.log.some(function (l) { return l.kind === 'helps'; });
      if (s) faces(me, s); else scene.change({ people: { teacher: { mood: 'worried' } } });
      me.page = 0; me.problem = '';
      me.now = { free: true, done: true, over: true, level: 'not yet', list: (s && s.who !== 'teacher' ? [{ who: s.who, mood: s.mood, words: [s.says] }] : []).concat({ who: 'teacher', mood: 'worried', words: ['I’ll take care of ' + name + ' now. People need a chef who is kind.'] }),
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
      me.page = 0; me.now = { free: true, done: true, list: [{ who: s.who, mood: s.mood, words: [s.says] }].concat(s.who !== 'teacher' && (/^(mistake|unkind)$/.test(s.kind) || /\?/.test(s.says)) ? { who: 'teacher', mood: 'smile', words: ['I’ll help ' + NAMES[s.who] + ' with the rest now. It will be okay.'] } : []), back: { well: s.good, tricky: s.missed, tip: s.next }, level: s.level };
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
        me.busy = ''; me.known.push((NAMES[r.step.who] || 'Chef Marco') + ' said: ' + r.step.says); goOn(me, r.step);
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
        function one(again, why) {
          return ask(startPrompt(id, age, plot) + (why ? '\n\nYOUR FIRST TRY WAS NOT GOOD ENOUGH: ' + why + ' Write all fields again.' : ''), '').then(function (r) {
            var s = r.ok ? checkStart(r.data, id, age, plot) : null;
            if ((!s || BASE.told(r.data, plot.cast)) && again && !late && !/log in/i.test(r.error || '')) return one(false, !r.ok ? '' : s ? 'The start names the reason already, or the reason is only the issue in other words, or the first goal is the work with the hands again, or "left" is about something new. What the work with the hands shows is known after it. The reason and all three goals are about what a person here did, needs or believes.' : r.data && amiss(r.data, plot) || 'A field was missing, too long, or named somebody who is not in the story.').then(function (second) { return second.start || !s ? second : { start: s, data: r.data, why: '' }; });
            return { start: s, data: r.data, why: String(r.error || '') };
          });
        }
        Promise.race([one(true), new Promise(function (done) { setTimeout(function () { late = true; done({ why: '' }); }, MAKE_MS); })]).then(function (r) {
          if (!alive || game !== me) return;
          if (/log in/i.test(r.why)) { me.busy = ''; me.stuck = { words: r.why, again: write }; show(); return; }
          if (r.start) { remember(r.start.title, plot.can); var made = toPart(r.start, id, age, plot); made.begun = { prompt: startPrompt(id, age, plot), data: r.data, age: age, cast: made.cast, waits: Boolean(made.askFirst) }; play(made); } else play(ownStart(id, age));
        });
      }
      function play(made) {
        if (me.phase !== 'fun') { room(id, false, made); return; }
        me.busy = ''; me.ready = made;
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
          '<button type="button" class="button button-yellow" data-turn="1">Next</button>' + (me.page ? '<button type="button" class="button button-white" data-turn="-1">Back</button>' : '')) + '</div>' + tools((root.speechSynthesis ? READ : '') + (end ? SKIP.replace('Skip story', 'Look around') : ''));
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

  root.ChefStory = { start: start, stop: stop, part: part, lookBack: lookBack, skills: skillSet, own: OWN, make: { plot: newPlot, start: startPrompt, check: checkStart, part: toPart, next: storyPrompt, step: checkStep, rest: BASE.restPrompt, told: BASE.told, whole: BASE.checkWhole } };
})(typeof window !== 'undefined' ? window : this);
