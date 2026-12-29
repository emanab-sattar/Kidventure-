// Career Quest: the Teacher story.
// The pictures come from career-scenes-teacher.js. This file asks Gemini what happens next,
// checks the answer, and shows it. The first scene is always ours, and follows from what the child did in the
// activity. If Gemini cannot answer, the ready story goes on from there.
(function (root) {
  'use strict';

  var MOST_LETTERS = 160;      // the longest idea a child can type
  var MAKE_MS = 20000;         // the longest wait for a new story, then we use our own start

  // ---------------------------------------------------------------
  // THE THREE ROOMS
  // facts  = what is in the picture, so the words and the picture match
  // steps  = what each question must lead the child to think about
  // twists = one is picked each time, so the story is not always the same
  // The first scene and the story without Gemini are in STORIES, further down.
  // ---------------------------------------------------------------
  var ROOMS = {
    'math-corner': {
      about: 'Adam is trying hard. Find out why it is not working.',
      cast: ['kai'],
      facts: 'Adam sits at a table with Ms. Hannah. There are two baskets: one has 4 apples, the other has 2. Both baskets need the same number. Adam has used all 6 apples, so he does not see what is wrong. The same puzzle is on the board.',
      steps: ['Let Adam look at his own baskets, and find out what he is thinking.', 'Help only a little, so that he finds it by himself.', 'Wait while he is slow, without doing it for him.', 'Think about how to help Adam the next time he is stuck.'],
      twists: ['Adam thinks "share" only means "put some in each basket".', 'Adam is afraid to say he does not understand.', 'Adam is rushing because his friends have finished.', 'Adam counted correctly but does not know which apple to move.', 'Adam says "I am just bad at this".']
    },
    'group-table': {
      about: 'Everyone wants the same thing. Find a fair way.',
      cast: ['kai', 'zuri', 'mika', 'ravi'],
      facts: 'Adam, Zuri, Mika and Ravi sit at one table and make one big poster together. There is only one red marker. Adam had it first, and he was afraid that the others would spoil the house he drew. Now the poster is colored.',
      steps: ['Notice who is left out and how each child feels.', 'Find out why Adam did not want to share.', 'Help the children make peace and include everyone.', 'Find a fair way to use the marker next time.'],
      twists: ['Ravi waits the longest, but he is too quiet to say so.', 'The house was Adam\'s idea, and nobody said so.', 'Zuri says she asked first, and Mika says that is not true.', 'Adam did not notice that anyone was waiting.', 'Mika gave up her turn to be kind, and now she is sad about it.']
    },
    classroom: {
      about: 'Plants are new to your class. Find a way to show them.',
      cast: ['kai', 'isla', 'mika', 'malik'],
      facts: 'Adam, Isla, Mika and Malik sit at four desks. The lesson is about how a plant grows. This is new for them. The board had a lot of hard words. The class has just watched a real plant grow in a pot on the windowsill, and now the board shows three simple pictures.',
      steps: ['Notice who is still lost.', 'Find out which part is hard, and show it in a new and creative way.', 'Check that every child understands now.', 'Use a new way at the start of the next lesson.'],
      twists: ['Adam did not want to say that he was lost.', 'They sat for a long time and want to do something.', 'Malik already knew it, and Adam did not understand any of it.', 'Adam does not know what the water is for.', 'Isla learns best by touching things, not by listening.']
    }
  };
  // The same rooms for older children. The school work stays easy, because the player is the teacher.
  // What gets harder is helping people: 9-10 has two sides that both make sense, 11-12 has no perfect answer.
  var OLDER = {
    'math-corner': {
      '9-10': {
        about: 'Adam is sure he is right. Help him see it for himself.',
        facts: 'Adam sits at a table with Ms. Hannah. On the table are two pizzas of the same size: one shows 1/2 and the other shows 1/3. Adam said 1/3 is bigger, because 3 is bigger than 2. Really 1/2 is bigger. Adam wants to go outside and play, and the teacher wants him to understand.',
        steps: ['Find out if Adam really understands, and not only knows the answer.', 'Balance what Adam wants, to go and play, with what he needs, to understand.', 'Let him try the next one alone, and wait while he thinks.', 'Think about how to help someone who is in a hurry.'],
        twists: ['Adam wants to be done, because his friends are already outside.', 'Adam is proud that he found his own rule, so it hurts to hear that it is wrong.', 'Adam guesses until the teacher looks happy.', 'Adam understands it with pizza, but not with only numbers.', 'Adam says "I am just bad at this".']
      },
      '11-12': {
        about: 'Adam is stuck, and the rest of your class is waiting.',
        facts: 'Adam sits at a table with Ms. Hannah. The puzzle on the board is a balance: a closed bag and 3 apples on one side, 8 apples on the other, and it is level. Adam said the bag holds 8. He forgot the 3 apples, so it is really 5. The rest of the class is in the next room, already finished and waiting for the teacher. They are not in the picture. The teacher cannot give everybody all of her time.',
        steps: ['Give Adam enough help to go on alone, but not so much that you do it for him.', 'Decide how to split your time between Adam and the class.', 'Notice how Adam feels about being the slow one.', 'See what your choice cost, and think about what you would do next time.'],
        twists: ['Adam says he is fine, so that nobody has to wait for him.', 'Adam works well when someone sits next to him, and stops when they leave.', 'Adam could do it alone, but he likes having the teacher to himself.', 'The class gets loud next door, and Adam thinks it is his fault.', 'Adam feels that everyone is always waiting for him.']
      }
    },
    'group-table': {
      '9-10': {
        title: 'Who Gets the Coins',
        about: 'They earned 12 coins together. Now they can’t agree.',
        facts: 'Adam, Zuri, Mika and Ravi sold lemonade together and got 12 coins. The lemonade stand was Adam\'s idea, and he sold 2 cups. Zuri sold 6 cups, the most. Mika and Ravi sold 2 cups each. Adam wants more because of the idea, and Zuri wants more because of the work. Both have a point. The teacher has just shared out the coins.',
        steps: ['Listen to the child who is not happy with the coins.', 'Notice that both sides make sense, and that the quiet children count too.', 'Help the children find a way that they can all live with.', 'Think about what they should agree on before they start next time.'],
        twists: ['Zuri was tired and did not want to say that she wanted help.', 'Adam feels that nobody said thank you for his idea.', 'Mika thinks everybody should get the same, but she is afraid to say it.', 'Ravi wanted to sell more, but he had to watch the money.', 'Nobody talked about the coins before they started.']
      },
      '11-12': {
        title: 'A Trip for Everyone',
        about: 'Share the trip money so that nobody stays home.',
        facts: 'Adam, Zuri, Mika and Ravi want to go on a class trip that costs 5 coins each. Adam had 3 coins, Zuri had 4, Mika had 4 and Ravi had only 1. There were 8 extra coins to share, and the teacher has just shared them out. Only the teacher knows how much each child had. Ravi does not want anybody to know how little he has. Zuri saved up for weeks.',
        steps: ['Make sure that everyone can go. The same for everyone is not always fair.', 'Protect Ravi from being embarrassed.', 'Explain the choice honestly, without telling anyone\'s secret.', 'Notice Zuri, who saved up and got less help.'],
        twists: ['Ravi would rather stay home than let people find out.', 'Zuri feels that saving up was for nothing.', 'Mika noticed that Ravi has less, and she is about to say it out loud.', 'Adam only wants to know the reason, and he does not mean to hurt anyone.', 'Zuri would happily give more, but she wants to be asked first.']
      }
    },
    classroom: {
      '9-10': {
        about: 'Half the class gets it, and half is lost. Teach them both.',
        facts: 'Adam, Isla, Mika and Malik sit at four desks. The lesson is about why plants need light. Isla and Malik know it already and were bored. Adam and Mika were lost. The teacher brought two plants of the same kind from home. Both got the same water. One stood by the window: it had light, so it could make food, and it is short, green and strong. The other stood in a dark cupboard: it grew tall to look for light, but without light it could not make food, so it is pale and weak. The class guessed which one grew taller, and then the teacher showed them both. The board shows a sun and a plant.',
        steps: ['Give both halves of the class something real to think about.', 'Let the children explain it, and not only the teacher.', 'Make sure that Adam and Mika do not feel slow.', 'Find out if everyone really understands.'],
        twists: ['Malik answers so quickly that nobody else gets time to think.', 'Mika pretends to understand, because Isla sits next to her.', 'Isla knows the words, but she cannot say why it happens.', 'Adam is afraid to ask in front of Malik.', 'Malik wants to help, but he just tells people the answer.']
      },
      '11-12': {
        about: 'Your plant just broke, and the class is waiting.',
        facts: 'Adam, Isla, Mika and Malik sit at four desks. The lesson today is about plants, and the class was going to look at a real one that Mika grew at home. A moment ago the pot fell over by itself and broke on the windowsill. It is nobody\'s fault. The roots are showing and there is soil everywhere. There are only ten minutes. The teacher has just picked two things from the room for a new lesson.',
        steps: ['Make the new lesson work with what is still in the room.', 'Notice how Mika feels about her plant.', 'Decide what to leave out, because there is not enough time for everything.', 'See what the new plan did well and what it cost.'],
        twists: ['Mika is trying not to cry.', 'Malik thinks the broken plant is more interesting than the lesson was.', 'Isla has five ideas at once, and nobody can follow her.', 'Adam thinks that everyone believes he bumped into it.', 'The class likes the new plan so much that nobody wants to stop.']
      }
    }
  };

  // ---------------------------------------------------------------
  // THE STORIES THAT ARE READY
  // Every story starts with the activity. after[result] is what happens because of what the child did there.
  // Then each choice leads to its own next moment, so the story always fits what was picked.
  //   choice: [button, 'who|what they say', the owl's face, 'who:mood:arms ...', next moment, feedback, extra]
  //   next moment: a name in q, 'end', or 'act' (go back to the activity and change it)
  //   feedback: 'what went well', or ['what was tricky', 'what to try next time'] for a choice that did not work
  //   @ is the child who was left out in the activity, and @name is their name
  // rest = where the story goes on when Gemini stops answering. more = one idea for a child who did everything well.
  // ---------------------------------------------------------------
  var AGAIN = ['Share the coins again', '', 'thinking', '', 'act'];
  var STORIES = {
    'math-corner': {
      '6-8': {
        skill: 'Patience', rest: 'eight', kind: 'You stayed with Adam and tried to help him. That was kind!', more: 'When a friend is stuck, wait before you help. You can try it today!',
        after: { same: ['kai|Oh! So both baskets need the same number of apples.', 'happy', 'kai:surprised:raise', 'try', 'You showed Adam a small one first. That made the big one easier!'] },
        q: {
          'try': ['Now Adam looks at his own baskets. What do you do?', [
            ['Wait and let him try', 'kai|This basket has more apples. I can move one!', 'proud', 'kai:happy:cheer', 'eight', 'You were so patient with Adam! You gave him time, and he found it by himself.', { fair: 3 }],
            ['Ask him what he sees', 'kai|4 here, and 2 there. That’s not the same!', 'happy', 'kai:surprised:raise', 'move', 'You asked Adam what he saw. That helped him find the problem by himself!'],
            ['Move the apple for him', 'kai|Oh. But I wanted to move it all by myself.', 'worried', 'kai:sad:down', 'sorry', ['Adam was sad, because he wanted to move the apple himself.', 'Give one small hint, and then wait.'], { fair: 3 }]]],
          move: ['Adam sees it now. What do you do next?', [
            ['Let him move the apple', 'kai|Three here, and three there! Now they’re the same!', 'proud', 'kai:proud:cheer', 'eight', 'You let Adam move the apple. He was proud, because he did it by himself!', { fair: 3 }],
            ['Show him with your hands', 'kai|Oh. But I wanted to move it all by myself.', 'worried', 'kai:sad:down', 'sorry', ['Adam was sad, because he wanted to move the apple himself.', 'Give one small hint, and then wait.'], { fair: 3 }],
            ['Ask him where it should go', 'kai|To the basket with 2! Look, now they’re the same!', 'happy', 'kai:happy:cheer', 'eight', 'You asked Adam where the apple should go. So he found the answer by himself!', { fair: 3 }]]],
          sorry: ['Adam looks sad. How can you make it better?', [
            ['Give him a new one to try', 'kai|Can I? Okay, and this time I do it alone!', 'happy', 'kai:happy:raise', 'eight', 'You saw that Adam was sad, and you gave him a new turn. Then he wanted to try again!'],
            ['Say sorry to him', 'kai|It’s okay. Can I do the next one by myself?', 'smile', 'kai:smile:down', 'eight', 'You said sorry to Adam. That was brave, and he felt better!'],
            ['Tell him that it’s only an apple', 'kai|But I wanted to move it. It was my turn!', 'thinking', 'kai:sad:down', 'eight', ['Adam wanted to move it himself, and that was important to him.', 'When someone is sad, ask what they wanted.'], { again: true }]]],
          eight: ['Now he gets 8 apples. He is slow. What do you do?', [
            ['Wait and smile', 'kai|Four here, and four there! I did it all alone!', 'proud', 'kai:proud:cheer', 'big', 'You waited, even when Adam was slow. He did it by himself, and he was so proud!', { fair: 4 }],
            ['Give one small hint', 'kai|One here, and one there. Now I know how it works!', 'happy', 'kai:happy:raise', 'big', 'You gave Adam one small hint, and not the answer. That is what a good teacher does!', { fair: 4 }],
            ['Finish it for him', 'kai|But I was nearly done! I only had one more apple.', 'worried', 'kai:sad:down', 'last', ['Adam was nearly done, and he wanted to do the last part himself.', 'When someone is slow, wait a little longer.'], { fair: 4 }]]],
          last: ['He was so close! What do you do now?', [
            ['Say sorry and let him try again', 'kai|Okay. This time I’ll move all the apples by myself!', 'happy', 'kai:happy:raise', 'big', 'You said sorry and gave Adam one more try. That made him smile again!'],
            ['Ask him to show you how', 'kai|Look! You put one here, and then one there.', 'proud', 'kai:proud:raise', 'big', 'You asked Adam to show you how. Then he was the teacher, and he loved it!'],
            ['Tell him that it’s done now', 'kai|But I didn’t finish it. You did the last part.', 'thinking', 'kai:sad:down', 'big', ['The work was done, but Adam didn’t get to finish it.', 'Let someone do the last part themselves.'], { again: true }]]],
          big: ['Now Adam wants to try 20 apples! What do you do?', [
            ['Start with 10 and see', 'kai|Five and five! That was easy. Now I want the big one!', 'happy', 'kai:happy:raise', 'end', 'You let Adam start with 10 apples. So the big one didn’t scare him.'],
            ['Ask how he wants to start', 'kai|One here, and one there, until all of them are gone!', 'proud', 'kai:proud:cheer', 'end', 'You asked Adam how he wants to start, and he had his own plan!'],
            ['Say that it’s too hard for him', 'kai|Too hard? But I didn’t even try it yet.', 'worried', 'kai:sad:down', 'bigger', ['Adam wanted to try, and he heard that he couldn’t do it.', 'Let someone try first. Then you can still help.']]]],
          bigger: ['Adam puts his apples away. What do you do now?', [
            ['Say sorry and get 20 apples', 'kai|All for me? Okay! One here, and one there!', 'happy', 'kai:happy:raise', 'end', 'You said sorry, and Adam got to try the big one after all.'],
            ['Do it together with him', 'kai|You take one, and then I take one! This is fun!', 'happy', 'kai:happy:cheer', 'end', 'You did the big one together with Adam. So he dared to try it.'],
            ['Tell him to try it next year', 'kai|Next year? But I want to try it now!', 'thinking', 'kai:sad:down', 'end', ['Adam still wanted to try it today, and he couldn’t.', 'When someone wants to learn, give them a chance.'], { again: true }]]]
        }
      },
      '9-10': {
        skill: 'Patience', rest: 'next', kind: 'You stayed with Adam, even when he wanted to leave. That takes patience.', more: 'Next time a friend gets something wrong, ask how they worked it out. You’ll learn how they think.',
        after: { saw: ['kai|Oh. There are more slices, so each one is smaller. Can I go now?', 'smile', 'kai:surprised:down', 'go', 'You showed Adam the pizzas and didn’t just tell him he was wrong. So he could see it with his own eyes.'] },
        q: {
          go: ['He sees it, but he’s already looking at the door. What now?', [
            ['Ask him to explain it to you', 'kai|If more people share, everyone gets less. So 1/3 is smaller!', 'proud', 'kai:happy:raise', 'next', 'You asked Adam to explain it in his own words. That’s how you both knew he really understood.'],
            ['Give him a rule and let him go', 'kai|Big number, small slice. Okay, I’ll remember that. Bye!', 'thinking', 'kai:smile:down', 'back', ['Adam learned a rule, but he didn’t know why it was true.', 'Ask someone to explain the idea in their own words.']],
            ['Ask him for one last example', 'kai|One more? Okay. A cake for 2, or a cake for 5. With 2, I get more!', 'happy', 'kai:thinking:chin', 'next', 'You asked Adam for one example of his own. That showed both of you that he understood it.']]],
          back: ['Five minutes later he’s back, and he’s confused again. What do you do?', [
            ['Ask which part got mixed up', 'kai|I know the rule, but I forgot why. It’s about the slices, right?', 'happy', 'kai:thinking:chin', 'next', 'You asked Adam which part was hard, and you didn’t make him feel bad for coming back. That’s real patience.'],
            ['Look at the pizzas again with him', 'kai|Oh, right! There are more slices, so each one is smaller. That’s why!', 'happy', 'kai:happy:raise', 'next', 'You looked at the pizzas again with Adam. The picture helped him more than the rule.'],
            ['Say that he knew it before', 'kai|I knew it before, but now I’m mixed up again. And I can’t say why.', 'thinking', 'kai:confused:chin', 'next', ['Adam knew that already, but he still couldn’t explain it.', 'Ask which part is hard now.'], { again: true }]]],
          next: ['One more to try: 1/4 or 1/5? He’s thinking. What do you do?', [
            ['Stay quiet and wait', 'kai|1/4 is bigger! I didn’t even need the pizza this time.', 'proud', 'kai:proud:cheer', 'sure', 'You stayed quiet while Adam was thinking, and that’s harder than it sounds. He worked it out all by himself!'],
            ['Ask how he would cut the pizzas', 'kai|If I cut it into five, the slices are really small. So 1/4 is bigger!', 'happy', 'kai:happy:raise', 'sure', 'You asked Adam how he would cut the pizzas. That was just enough help for him to find the answer.'],
            ['Tell him, so he can go and play', 'kai|Okay, thanks. But now I don’t know if I can do it alone.', 'worried', 'kai:worried:hold', 'own', ['Adam heard the answer, but he didn’t find out if he could do it himself.', 'When someone is thinking, wait a bit longer.']]]],
          own: ['He isn’t running outside. He’s still looking at the board. What now?', [
            ['Give him a new one to try', 'kai|1/3 or 1/6? That’s easy, it’s 1/3! Okay, now I can go and play.', 'proud', 'kai:proud:cheer', 'sure', 'You noticed that Adam wanted to try, and you gave him another chance. He left feeling proud.'],
            ['Ask if he wants to stay or go', 'kai|I want to stay a bit. I want to know if I really get it.', 'happy', 'kai:smile:raise', 'sure', 'You let Adam choose for himself. He stayed because he wanted to, and that’s the best reason to learn.'],
            ['Tell him to go and play now', 'kai|But I’m not done yet. I still want to know if I get it.', 'thinking', 'kai:sad:down', 'sure', ['Adam wanted to know if he got it, and then he had to stop.', 'Ask what someone wants before you decide.'], { again: true }]]],
          sure: ['At the door, Adam says, “But I was so sure about my rule.” What do you tell him?', [
            ['Good that you checked it yourself', 'kai|Yeah! Next time I’ll look at the slices first, and then I’ll be sure.', 'happy', 'kai:happy:raise', 'end', 'You told Adam that checking was a good idea. Now he knows what to do when he’s not sure.'],
            ['I mix things up sometimes, too', 'kai|You too? But you’re a teacher! Okay, then it’s not so bad.', 'smile', 'kai:surprised:down', 'end', 'You told Adam that you make mistakes, too. So he didn’t have to feel bad about his.'],
            ['You should have asked me first', 'kai|But I didn’t know that it was wrong. So how could I ask?', 'worried', 'kai:sad:down', 'sureFix', ['Adam couldn’t ask, because he didn’t know that his rule was wrong.', 'Say what someone can do next time.']]]],
          sureFix: ['Adam isn’t smiling anymore. What do you say now?', [
            ['I’m sorry. Your idea made sense', 'kai|Right? 3 is bigger than 2. It just doesn’t work with slices.', 'smile', 'kai:smile:down', 'end', 'You said sorry, and you saw why Adam had thought that. So he felt smart again.'],
            ['What would you tell a friend?', 'kai|I’d say: look at the slices first. Then you can see it!', 'happy', 'kai:happy:raise', 'end', 'You asked Adam what he would tell a friend. So he said the most important thing himself.'],
            ['Don’t think about it anymore', 'kai|I can’t just stop. Now I feel silly because of my rule.', 'thinking', 'kai:sad:down', 'end', ['Adam still felt silly because of his rule.', 'Talk about what was good in someone’s idea.'], { again: true }]]]
        }
      },
      '11-12': {
        skill: 'Patience', rest: 'talk', kind: 'You had two places to be at once, and you kept trying to help Adam. That’s not easy.', more: 'Try this with someone you know: show them the first step, then let them do the rest.',
        after: {
          step: ['kai|Wait, don’t tell me the rest. I think I know how it goes on.', 'happy', 'kai:thinking:chin', 'class', 'You showed Adam one step and then stopped. That left something for him to work out on his own.'],
          all: ['kai|So there are 5 in the bag. But I only watched you do it.', 'thinking', 'kai:worried:hold', 'watched', ['The puzzle was solved, but there was nothing left for Adam to try.', 'Show the first step, and then stop.']]
        },
        q: {
          watched: ['He has the answer, but he doesn’t look happy about it. What do you do?', [
            ['Set up a new puzzle for him', 'kai|A bag and 2 apples on one side, and 6 on the other. Okay, give me a minute.', 'smile', 'kai:thinking:chin', 'class', 'You noticed that Adam wanted to do it himself, and you gave him a new puzzle. That’s a good way to fix it.'],
            ['Ask him to explain what you did', 'kai|You took the same number of apples off both sides. Can I try one now?', 'happy', 'kai:surprised:raise', 'class', 'You asked Adam to explain the puzzle to you. That helped him to really understand it.'],
            ['Give him a harder puzzle', 'kai|A harder one? But I don’t even understand this one yet.', 'thinking', 'kai:worried:hold', 'class', ['Adam didn’t understand this puzzle yet, so a harder one was too much.', 'Make sure that the first step is clear.'], { again: true }]]],
          'class': ['It’s getting loud next door, and Adam needs more time. What now?', [
            ['Give the class a job, then come back', 'kai|Oh, you came back! I thought you’d stay with the others now.', 'happy', 'kai:surprised:hold', 'wait', 'You gave the class something to do and still came back to Adam. Nobody was forgotten.'],
            ['Tell Adam to hurry up', 'kai|Never mind. Just go to the others, everyone’s waiting for you anyway.', 'worried', 'kai:sad:down', 'gaveup', ['Adam only heard that he was too slow, so he gave up.', 'When there isn’t much time, say when you’ll be back.']],
            ['Let two children help the class', 'kai|Those two are really good at that. Okay, then back to the bag.', 'smile', 'kai:smile:chin', 'wait', 'You let two children help the class. So the others had help, and you had time for Adam.']]],
          gaveup: ['Adam has stopped working. What do you say?', [
            ['I was stressed. It wasn’t about you.', 'kai|Oh, okay. I thought it was because of me. Can I have two more minutes?', 'smile', 'kai:smile:hold', 'wait', 'You told Adam the truth about how you felt. He stopped blaming himself and tried again.'],
            ['Take your time. I’ll check on them.', 'kai|Okay, then I’ll keep trying. But you’ll come back, right?', 'smile', 'kai:worried:hold', 'wait', 'You gave Adam time without leaving him alone with it. He knew that you’d be back.'],
            ['Come on, it’s not that hard.', 'kai|If it’s not that hard, then why can’t I do it?', 'thinking', 'kai:sad:down', 'wait', ['Adam heard that it isn’t hard, so he felt even worse.', 'Say that it’s okay when something is hard.'], { again: true }]]],
          wait: ['Adam is nearly there, but he’s slow. How do you help?', [
            ['Stay close and say nothing', 'kai|I’ve got it! And this time, I didn’t guess. I really know why it works.', 'proud', 'kai:proud:cheer', 'talk', 'You stayed close and didn’t say a word, and that’s harder than helping. Adam got there by himself.'],
            ['Leave him a hint and check later', 'kai|It took me a long time, but I found it out all by myself.', 'proud', 'kai:proud:hold', 'talk', 'You left Adam a hint and let him do the rest. So he could say that he did it himself.'],
            ['Do the last bit for him', 'kai|Oh. I was just about to do that part myself.', 'worried', 'kai:sad:down', 'last', ['Adam had worked hard for the last part, and then somebody else did it.', 'When someone is almost done, wait.']]]],
          last: ['That was his part. What now?', [
            ['Admit that you jumped in too early', 'kai|It’s okay. But let me do the next one alone, please.', 'smile', 'kai:smile:down', 'talk', 'You told Adam that you helped him too early. He trusted you more after that.'],
            ['Let him check your answer', 'kai|Hang on. Yes, that’s right. I think I would have found that, too.', 'smile', 'kai:thinking:chin', 'talk', 'You let Adam check your work. That gave him a part in it again.'],
            ['Tell him that he was so close', 'kai|Yes, I was close. But I wanted to finish it, and now it’s done.', 'thinking', 'kai:sad:down', 'talk', ['Adam wanted to finish the puzzle, so being close didn’t help.', 'Let someone do the last part themselves.'], { again: true }]]],
          talk: ['On the way out he says, “I always make everyone wait.” What do you tell him?', [
            ['Everyone needs more time sometimes.', 'kai|Even you sometimes? Okay. It really helps to know that.', 'proud', 'kai:smile:hold', 'end', 'You told Adam that everyone needs more time sometimes. He stopped feeling like the only one.'],
            ['What would make it easier for you?', 'kai|Maybe I could start a bit before the others. Then nobody has to wait.', 'happy', 'kai:thinking:chin', 'end', 'You asked Adam what would help him. It turned out that he had a good idea of his own.'],
            ['Try to be quicker next time.', 'kai|Okay. Then next time, I’ll just say that I’m done, even if I’m not.', 'worried', 'kai:sad:down', 'hide', ['Adam thought that being slow is bad, so he wanted to hide it.', 'Tell people that it’s okay to be slow.']]]],
          hide: ['That’s not what you wanted. What do you say?', [
            ['I’d rather wait than have you pretend.', 'kai|Really? Okay. Then I’ll tell you when I need more time.', 'proud', 'kai:smile:hold', 'end', 'You made it safe for Adam to tell you the truth. Now he’ll ask when he needs help.'],
            ['That came out wrong. Slow is fine.', 'kai|Okay, that’s good. Can I ask you a bit sooner next time?', 'happy', 'kai:smile:raise', 'end', 'You told Adam that being slow is fine after all. So he felt okay about asking for help.'],
            ['Then ask a friend next time.', 'kai|So I shouldn’t ask you anymore? Okay. Then I won’t.', 'thinking', 'kai:sad:down', 'end', ['Adam thought that he can’t ask you for help anymore.', 'Tell people that they can always ask you.'], { again: true }]]]
        }
      }
    },
    'group-table': {
      '6-8': {
        skill: 'Fairness', rest: 'rule', kind: 'You wanted to be fair to all four children. That is hard, and you tried!', more: 'Look for the quiet child who is waiting. You can do that at home and at school!',
        after: {
          all: ['kai|The poster looks different now. I liked my house before.', 'thinking', 'kai:sad:down:- zuri:happy mika:happy ravi:happy', 'quiet', 'You gave every child a turn. That was fair, and nobody was left out!'],
          left: ['@|Everyone colored a part of the poster, but not me.', 'worried', 'kai:smile:down:- zuri:smile mika:smile ravi:smile @:sad:down', 'left', ['@name waited, but didn’t get a turn.', 'Look for the child who is still waiting.']]
        },
        q: {
          left: ['The poster is done. How can you make it right?', [
            ['Let @name add a big sun', '@|Yes, a sun! I’ll make it really big and red!', 'happy', '@:happy:cheer', 'quiet', 'You let @name add a big sun, so nobody was left out. That was very fair!'],
            ['Say sorry to @name', '@|It’s okay. But can I go first the next time?', 'smile', '@:smile:down', 'quiet', 'You said sorry to @name. That was brave, and it helped!'],
            ['Say “Maybe next time”', '@|You always say that. And then it’s never my turn.', 'worried', '@:sad:down', 'still', ['“Maybe next time” didn’t help @name today.', 'Do one small thing right now to make it fair.']]]],
          still: ['@name is still sad. What do you do now?', [
            ['Make a new part to color', '@|Can I make a red sun? I can do that!', 'happy', '@:happy:cheer', 'quiet', 'You made a new part to color. Then @name got a turn too!'],
            ['Ask @name what would help', '@|I want to pick the next color. Can it be red?', 'happy', '@:smile:raise', 'quiet', 'You asked @name what would help. That was kind, and it worked!'],
            ['Say that the poster is pretty', '@|Yes, it is. But I didn’t color any of it.', 'thinking', '@:sad:down', 'quiet', ['@name still didn’t get a turn, and nice words didn’t change that.', 'Find something that @name can do now.'], { again: true }]]],
          quiet: ['But Adam still looks sad about the poster. What do you do?', [
            ['Ask him why', 'kai|The house was my idea, and nobody said that.', 'happy', 'kai:sad:down', 'idea', 'You asked Adam why he was sad. Then he could tell you what was wrong!'],
            ['Show him a nice part', 'kai|Oh! The kite does look good up there in the sky.', 'happy', 'kai:smile:down', 'rule', 'You showed Adam a nice part of the poster. That made him feel better!'],
            ['Tell him to stop it', 'kai|But I’m not doing anything bad. I’m only sad.', 'worried', 'kai:sad:down', 'sad', ['Adam was sad, and nobody asked him why.', 'Ask “What is wrong?” Then listen.']]]],
          sad: ['Adam is still sad. How can you help?', [
            ['Ask him what is wrong', 'kai|The house was my idea, and nobody said that.', 'thinking', 'kai:sad:hold', 'idea', 'You asked Adam what was wrong, and you listened. That helped a lot!'],
            ['Sit next to him', 'kai|Thanks. I just liked my house the way it was before.', 'smile', 'kai:smile:down', 'rule', 'You sat next to Adam when he was sad. Sometimes that is the best help!'],
            ['Tell him to smile again', 'kai|But I can’t smile now. I still feel sad.', 'thinking', 'kai:sad:down', 'rule', ['Adam was still sad, and nobody knew why.', 'Ask “What is wrong?” Then listen.'], { again: true }]]],
          idea: ['The house was Adam’s idea. What do you do?', [
            ['Say thank you for his idea', 'kai|You’re welcome! Now I like our poster a lot more.', 'happy', 'kai:happy:cheer', 'rule', 'You said thank you to Adam for his idea. He felt seen, and he was happy to share!'],
            ['Let him name the poster', 'kai|Then I call it “Our House,” because we all made it!', 'happy', 'kai:happy:cheer', 'rule', 'You let Adam name the poster. He picked a name for everyone!'],
            ['Say that you all had ideas', 'kai|But the house was my idea. That’s the biggest part!', 'thinking', 'kai:sad:down', 'rule', ['The house was Adam’s idea, and nobody said that.', 'Say who had the idea.'], { again: true }]]],
          rule: ['Tomorrow there is one red marker again. What is fair?', [
            ['Use a sand timer', 'mika|When the sand stops, we give the marker to someone else!', 'happy', 'kai:smile:down zuri:happy mika:happy:raise ravi:happy', 'end', 'You used a sand timer to take turns. Now nobody has to fight for the marker!', { props: [{ item: 'sandTimer', spot: 'table-3' }] }],
            ['Let the class make a rule', 'zuri|Everybody colors one part, and then you pass it on!', 'proud', 'kai:smile:down zuri:proud:raise mika:happy ravi:happy', 'end', 'You let the children make a rule for the marker. It is easy to follow your own rule!'],
            ['The first one can keep it', 'ravi|But I’m never the first one. So I never get it!', 'worried', 'ravi:sad:down', 'first', ['Ravi is quiet, so he would never be the first one to get the marker.', 'Ask yourself if a rule is fair for the quiet ones too.']]]],
          first: ['Ravi looks sad. What else can you try?', [
            ['Ask Ravi for an idea', 'ravi|We can write a list with all the names on it!', 'proud', 'ravi:happy:raise zuri:smile mika:smile', 'end', 'You asked Ravi, the quiet one. He had a great idea!'],
            ['Take turns with a timer', 'ravi|Yes! Then I get a turn with the red marker too!', 'happy', 'ravi:happy:cheer zuri:smile mika:smile', 'end', 'You changed the rule so that it was fair for Ravi. That was a big help!', { props: [{ item: 'sandTimer', spot: 'table-3' }] }],
            ['Tell Ravi to be quicker', 'ravi|I tried that! But the others are always quicker than me.', 'thinking', 'ravi:sad:down', 'end', ['Ravi tried to be quick, but he still didn’t get a turn.', 'Find a rule where everyone gets a turn.'], { again: true }]]]
        }
      },
      '9-10': {
        skill: 'Fairness', rest: 'next', kind: 'You tried to be fair to four people at once, and you didn’t give up.', more: 'Next time you make something with friends, talk about who gets what before you start.',
        after: {
          fair: ['zuri|Some for the idea, and more for the work. I’m okay with that.', 'happy', 'kai:smile:down zuri:smile:down mika:smile:down ravi:smile', 'quiet', 'You thought about Adam’s idea and about Zuri’s work. That’s why they could both say yes.'],
          same: ['zuri|Everyone gets the same? But I sold half of all the cups!', 'thinking', 'kai:smile:down zuri:worried:down mika:smile:down ravi:smile', 'point'],
          work: ['kai|So it’s only about the cups? But the stand was my idea.', 'thinking', 'kai:worried:hold zuri:smile:down mika:smile:down ravi:smile', 'point'],
          most: ['zuri|Adam gets more than me? But I sold the most cups!', 'thinking', 'kai:smile:down zuri:cross:down mika:worried ravi:thinking', 'point'],
          little: ['@|I don’t understand it. Why do I get so much less than the others?', 'worried', 'kai:smile:down zuri:smile:down mika:smile:down ravi:smile @:sad:down', 'little', ['@name helped too, but got very few coins, and nobody said why.', 'Think about what each person did, and tell them your reasons.']]
        },
        q: {
          little: ['@name is upset about the coins. What do you do?', [
            AGAIN,
            ['Ask @name what would be fair', '@|Not the same for everyone. I just want it to make sense.', 'smile', '@:thinking:down', 'point', 'You asked @name what would be fair and really listened. That calmed things down.'],
            ['Say that life isn’t always fair', '@|That’s not a reason. I want to know why it’s like that.', 'worried', '@:cross:down', 'reason', ['@name still didn’t know the reason, and only felt worse.', 'When someone asks why, give them a real reason.']]]],
          reason: ['@name wants a real answer. What do you do?', [
            ['Explain how you decided', '@|Okay. I don’t love it, but now I know why you did it.', 'smile', '@:smile:down', 'quiet', 'You explained your reasons honestly. @name could accept it, because it made sense.'],
            AGAIN,
            ['Say that a teacher has to decide', '@|I know that. But it still doesn’t tell me why I get less.', 'thinking', '@:sad:down', 'quiet', ['@name knew that you decided, but still didn’t know why.', 'When someone asks why, give them a real reason.'], { again: true }]]],
          point: ['Not everyone is happy with this. What do you do now?', [
            ['Let Adam and Zuri both explain', 'zuri|He had the idea, and I did the work. We needed both.', 'proud', 'kai:smile:down zuri:smile:raise mika:smile ravi:smile', 'quiet', 'You listened to both Adam and Zuri, and that takes real patience. They calmed down because of you.'],
            AGAIN,
            ['Tell them to stop arguing', 'kai|Fine, then I’ll stop. But nobody asked me what I think.', 'worried', 'kai:cross:down zuri:cross:down mika:worried', 'argue', ['The arguing stopped, but nobody had listened to Adam.', 'Let each person tell their side before you decide.']]]],
          argue: ['It’s quiet now, but nobody looks happy. What do you do?', [
            ['Let each of them tell their side', 'kai|I just wanted someone to say that the stand was a good idea.', 'happy', 'kai:smile:hold zuri:thinking:down mika:smile', 'quiet', 'You let each child tell their side. Then you found out what Adam really wanted.'],
            AGAIN,
            ['Ask them to shake hands', 'kai|Okay, we shook hands. But I’m still upset about the coins.', 'thinking', 'kai:worried:hold', 'quiet', ['They shook hands, but they were still upset.', 'Ask each person what happened.'], { again: true }]]],
          quiet: ['The coins are shared, and it’s quiet. What do you do now?', [
            ['Ask everyone how they feel', 'zuri|A bit tired. I wish someone had helped me carry the cups.', 'thinking', 'zuri:sad:hold kai:surprised:down mika:thinking ravi:thinking', 'help', 'You asked everyone how they felt, and not only the loud ones. That’s how you found out about Zuri.'],
            ['Ask Mika and Ravi what they think', 'mika|I’m okay with it. It’s nice that you ask us, too.', 'happy', 'mika:happy:raise ravi:smile kai:smile zuri:smile', 'next', 'You asked Mika and Ravi too, and not only the two who argued. They felt that they counted.'],
            ['Say “Good, all done” and leave', 'zuri|I guess so. Can I put the coins away now?', 'worried', 'zuri:sad:down', 'guess', ['Zuri wasn’t really okay, and nobody asked her.', 'When someone says “I guess so,” ask one more time.']]]],
          guess: ['That didn’t sound like a yes. What do you do?', [
            ['Ask Zuri what’s wrong', 'zuri|I’m just tired. I wish someone had helped me carry the cups.', 'thinking', 'zuri:sad:hold kai:surprised:down', 'help', 'You heard that Zuri wasn’t okay, and you asked again. Not everyone would notice that.'],
            ['Tell her that she worked hard', 'zuri|I did! My arms still hurt. Thank you for seeing that.', 'happy', 'zuri:happy:down', 'next', 'You told Zuri that you saw how hard she worked. That meant more to her than the coins.'],
            ['Say “Good!” and go on', 'zuri|I only said “I guess so.” I carried all the cups alone today!', 'thinking', 'zuri:sad:down', 'help', ['Zuri wasn’t really okay, and nobody asked her why.', 'When someone doesn’t sound happy, ask one more time.'], { again: true }]]],
          help: ['Zuri carried all the cups alone. What do you do?', [
            ['Ask the others how they can help', 'ravi|Oh, I didn’t see that. I’ll help you carry them next time!', 'proud', 'ravi:happy:raise zuri:smile:down kai:smile mika:smile', 'next', 'You let the others find a way to help Zuri. Ravi had an answer right away.'],
            ['Thank her in front of everyone', 'zuri|Thank you. That feels even better than getting more coins.', 'happy', 'zuri:happy:down kai:smile mika:smile ravi:smile', 'next', 'You thanked Zuri in front of everyone. She stopped feeling that nobody saw her work.'],
            ['Say that she should have asked', 'zuri|But I did ask! Nobody heard me, because it was so loud.', 'thinking', 'zuri:sad:down', 'next', ['Zuri did ask for help, but it sounded like it was her fault.', 'Ask what would have helped, and plan it for next time.'], { again: true }]]],
          next: ['They want to do the stand again. What should they do first?', [
            ['Agree about the coins', 'kai|So we decide first, and then we sell. Deal!', 'proud', 'kai:happy:raise zuri:happy:down mika:happy:down ravi:happy', 'end', 'You helped the children agree about the coins before they start. So they won’t argue next time.'],
            ['Share out the jobs', 'ravi|I’ll count the money. I’m good at that!', 'happy', 'ravi:happy:raise zuri:happy:down mika:smile:down kai:smile:down', 'end', 'You shared out the jobs for the lemonade stand. Now nobody has to do most of the work alone.'],
            ['Just start, it’ll be fine', 'mika|That’s what we said last time. And then we all had a fight.', 'worried', 'mika:worried:hold zuri:worried:down', 'again', ['Nobody talked about the coins before the next lemonade stand.', 'Agree on the rules before you start.']]]],
          again: ['Mika is right. What do you do?', [
            ['Let Mika start the talk', 'mika|Okay. First question: what happens to the coins?', 'proud', 'mika:proud:raise zuri:smile:down kai:smile ravi:smile', 'end', 'You listened to Mika, who is usually quiet. She knew exactly what to talk about.'],
            ['Write down a plan together', 'zuri|Good idea. Then it’s on paper, and nobody has to fight about it.', 'happy', 'zuri:happy:down kai:smile mika:smile ravi:smile', 'end', 'You wrote down a plan with the children. Now everyone knows what’s fair.'],
            ['Ask them to be nice next time', 'mika|We want to be nice. But who gets how many coins?', 'thinking', 'mika:thinking:down', 'end', ['Everyone wants to be nice, but nobody knows how to share the coins.', 'Agree on the rules before you start.'], { again: true }]]]
        }
      },
      '11-12': {
        skill: 'Fairness', rest: 'next', kind: 'There was no perfect answer here, and you kept looking for a fair one.', more: 'If you see someone being left out because of money, find a quiet way to help. They’ll remember it.',
        after: {
          all: ['kai|I got 2 coins, and Ravi got 4? Why does he get more than me?', 'thinking', 'kai:surprised:down zuri:thinking:down mika:thinking ravi:worried:hold', 'why', 'You noticed that the same for everyone would leave Ravi behind, and not everyone would have seen that. Because of you, they can all go.'],
          'short': ['@|I don’t think I’ll come on the trip. But it’s fine, really.', 'worried', 'kai:smile:down zuri:smile:down mika:thinking ravi:worried @:sad:down', 'stay', ['@name didn’t have enough for the ticket, and didn’t want to say so.', 'Ask if a plan works for everyone.']]
        },
        q: {
          stay: ['@name says it’s fine, but you know it isn’t. What do you do?', [
            ['Talk to @name alone', '@|I don’t have enough coins for the ticket. Please don’t tell the others about it.', 'thinking', '@:worried:hold', 'alone', 'You talked to @name in private. That made it safe to tell you the truth.'],
            AGAIN,
            ['Ask about it in front of everyone', '@|It’s nothing, okay? Can we please talk about something else now?', 'worried', '@:sad:down kai:surprised:down mika:worried', 'public', ['Everyone was listening, so @name didn’t want to tell you the real reason.', 'If something might be private, talk to that person alone.']]]],
          alone: ['Now you know the real reason. What do you do?', [
            AGAIN,
            ['Pay for all the tickets together', 'mika|So we put all our coins in one pot, and then everyone can go?', 'proud', 'mika:happy:raise kai:happy:down zuri:thinking:down ravi:smile:down', 'zuri', 'You put all the coins in one pot. So everyone can go, and nobody has to say how much they have.'],
            ['Give a tip for saving coins', '@|I already try, but there’s just not much left. Could we all put our coins in one pot?', 'thinking', '@:sad:down', 'zuri', ['@name was already saving, so a tip didn’t help.', 'Ask how you can help, and listen first.'], { again: true }]]],
          'public': ['That was awkward. How do you help @name now?', [
            ['Change the subject and talk later', '@|Thanks for not asking me again in front of the others. I don’t have enough coins.', 'thinking', '@:worried:hold kai:smile mika:smile', 'alone', 'You stopped asking @name in front of everyone. Later, @name trusted you enough to tell you.'],
            ['Say that you’ll find a quiet way', '@|Okay, thank you. Just don’t make a big thing out of it, please.', 'smile', '@:worried:hold kai:smile mika:smile', 'alone', 'You promised to help in a quiet way. So @name could say yes to your help.'],
            ['Say that it’s not a big deal', '@|For me, it is a big deal. Can we talk about something else, please?', 'thinking', '@:sad:down', 'alone', ['It was a big deal for @name, and everyone was still looking.', 'Talk about it later, when nobody else is listening.'], { again: true }]]],
          why: ['Adam wants to know why it isn’t the same. What do you tell the class?', [
            ['Everyone got what they need to go.', 'mika|So nobody has to stay home. That’s what we all wanted, isn’t it?', 'proud', 'mika:smile:raise kai:smile:down zuri:thinking ravi:smile:down', 'zuri', 'You told the truth without giving away Ravi’s secret. That’s hard to do, and you did it.'],
            ['Ravi only had 1 coin.', 'ravi|Now everyone knows it, and they’re all looking at me.', 'worried', 'ravi:sad:hold kai:surprised:down mika:worried zuri:worried', 'told', ['The others found out how little Ravi had, and that embarrassed him.', 'If something might be private, talk to that person alone.']],
            ['I want all of us to go together.', 'kai|Me too! The trip wouldn’t be any fun if somebody had to stay home.', 'happy', 'kai:smile:down mika:smile zuri:thinking ravi:smile:down', 'zuri', 'You told the class what matters: that everyone goes. And nobody heard about Ravi’s coins.']]],
          told: ['You can’t take it back now. What do you do?', [
            ['Say sorry to Ravi, on his own', 'ravi|It’s okay. I just wish you’d asked me before you told everyone.', 'smile', 'ravi:worried:down kai:smile mika:smile zuri:thinking', 'zuri', 'You said sorry to Ravi when nobody else was listening. So he knew that you cared.'],
            ['Say that it can happen to anyone', 'kai|That’s true. Last month, I didn’t have enough for the movies, either.', 'happy', 'kai:smile:hold ravi:smile:down mika:smile zuri:thinking', 'zuri', 'You showed the class that it can happen to anyone. After that, Ravi wasn’t alone with it.'],
            ['Ask everyone to forget it', 'ravi|They can’t just forget it. Look, they’re still looking at me.', 'thinking', 'ravi:sad:down', 'zuri', ['Nobody can forget a secret that easily, so Ravi felt worse.', 'Say sorry to the person first.'], { again: true }]]],
          zuri: ['Zuri saved up for weeks, and now everyone gets to go. What do you say to her?', [
            ['Tell her you know she saved up', 'zuri|Thank you. It’s easier to share when somebody sees how long I saved.', 'proud', 'zuri:smile:hold kai:smile mika:smile ravi:smile', 'next', 'You noticed Zuri, who gave something up without complaining. She just needed someone to see it.'],
            ['Ask her what fair means to her', 'zuri|I think it’s not that we all get the same. It’s that we all get to go.', 'happy', 'zuri:smile:raise ravi:happy:down kai:smile mika:smile', 'next', 'You asked Zuri what she thought was fair. She found the answer herself, and she meant it.'],
            ['Say that life isn’t always fair', 'zuri|So I saved up for all those weeks, and it was for nothing?', 'worried', 'zuri:cross:down mika:worried', 'waste', ['Zuri worked hard to save her coins, and she felt that nobody cared.', 'Tell people that you see what they gave up.']]]],
          waste: ['That came out wrong. What do you say now?', [
            ['No. You did well, and I saw it.', 'zuri|Okay. I just wanted someone to see that it wasn’t easy.', 'smile', 'zuri:smile:hold', 'next', 'You told Zuri that you saw how well she saved her coins. That was all she needed.'],
            ['You’re right to be annoyed.', 'zuri|Yes, I am a little. But I’m also glad that we’re all going.', 'smile', 'zuri:smile:down mika:smile', 'next', 'You let Zuri be annoyed and didn’t argue. Then she could be happy for the others too.'],
            ['It was only a few coins.', 'zuri|Not for me. I helped my neighbor every Saturday to get those coins.', 'thinking', 'zuri:sad:down', 'next', ['For Zuri, they were more than a few coins.', 'Tell people that you see what they gave up.'], { again: true }]]],
          next: ['There will be another trip next year. What would you change?', [
            ['Let people ask for help in private', 'ravi|We could put a note in a box. That’s easier than saying it.', 'proud', 'ravi:happy:down kai:smile zuri:smile mika:smile', 'end', 'You found a way to ask for help without being embarrassed. That will help people you don’t even know about.', { props: [{ item: 'feedbackBox', spot: 'table-3' }] }],
            ['Start saving together, in one pot', 'kai|Then it’s our trip money, and nobody has to know who gave how much.', 'happy', 'kai:happy:raise ravi:smile:down zuri:smile mika:smile', 'end', 'You had the idea to save together in one pot. So nobody has to feel left out.'],
            ['Only take people who can pay', 'mika|But then some of us stay home, and it isn’t really a class trip.', 'worried', 'mika:cross:down ravi:sad:down', 'pay', ['With that rule, someone like Ravi would stay home every time.', 'Think of the person that a rule is hardest for.']]]],
          pay: ['Mika has a point. What else could work?', [
            ['Ask the class for ideas', 'zuri|We could sell lemonade again, and use the coins to pay for everyone.', 'proud', 'zuri:happy:raise mika:happy:down ravi:smile:down kai:smile', 'end', 'You asked the class how everyone can come on the trip. Together, they found a way.'],
            ['Start saving earlier, together', 'ravi|So we each save one coin a week? I think I can do that.', 'happy', 'ravi:happy:down mika:smile:down kai:smile zuri:smile', 'end', 'You had the idea to save one coin a week. Ravi can do that too.'],
            ['Let people pay a bit later', 'mika|But what if someone doesn’t have enough later, either? Then it’s the same problem again.', 'thinking', 'mika:thinking:down', 'end', ['Someone who doesn’t have enough today may not have it later, either.', 'Look for a way that works for everyone.'], { again: true }]]]
        }
      }
    },
    classroom: {
      '6-8': {
        skill: 'Creativity', rest: 'new', kind: 'You wanted your class to understand, and you kept trying!', more: 'When words are too hard, try a picture or a game. You can do that with a friend!',
        after: { grown: ['mika|Oh! Now I know what all the hard words mean!', 'happy', 'kai:confused:down isla:happy mika:happy:raise malik:smile', 'check', 'You showed a real plant and not only words. The class woke up and watched!'] },
        q: {
          check: ['Adam still looks lost. What do you do?', [
            ['Ask him which part is hard', 'kai|I know the leaves. But what does the water do?', 'happy', 'kai:confused:raise', 'water', 'You asked Adam which part was hard. Now you know how to help him!'],
            ['Look at the plant with him', 'kai|I know the leaves. But what does the water do?', 'happy', 'kai:confused:raise', 'water', 'You looked at the plant again with Adam. Then he could tell you what was hard!'],
            ['Ask the class “Is it clear?”', 'isla|Yes, it is! Can we go outside and play now?', 'thinking', 'isla:smile kai:worried:down', 'clear', ['The others said yes, but Adam was too shy to say no.', 'Look at every face. A quiet child may need you.']]]],
          clear: ['Adam did not say yes. What do you do?', [
            ['Sit next to him and ask', 'kai|I know the leaves. But what does the water do?', 'smile', 'kai:confused:raise', 'water', 'You saw that Adam was quiet, and you asked him. That was kind!'],
            ['Let Mika show him', 'mika|Look, Adam! The plant drinks the water with its roots!', 'happy', 'mika:happy:raise kai:happy', 'new', 'You let Mika help Adam. Children can be great teachers too!'],
            ['Go on, so nobody gets bored', 'kai|Wait! I still don’t know what the water does!', 'thinking', 'kai:confused:down', 'water', ['The lesson went on, but Adam didn’t understand it yet.', 'Look at every face. A quiet child may need you.'], { again: true }]]],
          water: ['How can you show Adam what the water does?', [
            ['Act like a plant together', 'kai|I’m a plant! I drink the water with my feet!', 'excited', 'kai:excited:cheer isla:happy:cheer mika:happy:cheer malik:happy:cheer', 'new', 'You acted like a plant with the class. Adam laughed, and then he understood!'],
            ['Let him water the plant', 'kai|Look, the water is gone! It drinks, just like me!', 'happy', 'kai:happy:cheer', 'new', 'You let Adam water the plant with his own hands. That was better than any words!'],
            ['Read him a long page', 'kai|That’s a lot of words. I forgot the first ones already!', 'worried', 'kai:sad:down', 'loud', ['The long page had too many words for Adam.', 'If words don’t work, try a picture or a game.']]]],
          loud: ['That did not help. What can you try now?', [
            ['Draw it for him', 'kai|The water goes up into the leaves! Now I see it.', 'happy', 'kai:happy:raise', 'new', 'You drew a picture of the plant for Adam. Then he understood!'],
            ['Show him a wet and a dry leaf', 'kai|The dry one is so weak! So a leaf needs water!', 'happy', 'kai:surprised:raise', 'new', 'You showed Adam two leaves. He could see what the water does!'],
            ['Let him read it in the book', 'kai|But there are even more hard words in the book!', 'thinking', 'kai:confused:down', 'new', ['The book had even more words, and Adam was already lost.', 'If words don’t work, try a picture or a game.'], { again: true }]]],
          'new': ['Tomorrow you teach them about frogs. How do you start?', [
            ['With a frog game', 'malik|A game with frogs? Then can we all jump like them?', 'excited', 'malik:excited:raise kai:happy:cheer isla:happy:cheer mika:happy', 'end', 'You start tomorrow with a frog game. The class can’t wait!'],
            ['With three pictures', 'mika|First an egg, then a tadpole, and then a frog!', 'happy', 'mika:happy:raise kai:happy isla:smile malik:smile', 'end', 'You will start with pictures. Now everyone can follow from the start!'],
            ['With a lot of new words', 'isla|Oh no, not again! I didn’t know the last ones.', 'worried', 'isla:bored kai:worried malik:bored mika:worried', 'again', ['A lot of new words made the class sleepy again.', 'Start with something to see or do.']]]],
          again: ['They look sleepy. What else can you try?', [
            ['Ask the class for ideas', 'isla|Let’s all make a paper frog! Then we can play with it!', 'excited', 'isla:excited:raise kai:happy mika:happy malik:happy', 'end', 'You asked the class for ideas. They had a really fun one!'],
            ['Tell it like a story', 'kai|A story about a frog? Yes! What’s the frog’s name?', 'happy', 'kai:happy:cheer isla:smile mika:happy malik:smile', 'end', 'You’ll tell the frog lesson like a story. That was a great new idea!'],
            ['Tell them to sit up straight', 'isla|Look, I’m sitting up! But I’m still so sleepy.', 'thinking', 'isla:worried:down', 'end', ['The class sat up straight, but the lesson didn’t change.', 'Change the lesson when the class gets sleepy.'], { again: true }]]]
        }
      },
      '9-10': {
        skill: 'Creativity', rest: 'check', most: 5, kind: 'You had two halves of a class to think about, and you kept looking for a way.', more: 'When you explain something, let the other person guess first. Guessing makes people curious.',
        after: {
          both: ['malik|The plant with no light is the tall one? But it looks so weak.', 'happy', 'kai:thinking isla:surprised:down mika:happy malik:surprised:down', 'why', 'You let both halves of the class guess. The bored ones and the lost ones all had something to think about.'],
          quick: ['kai|Mika and I didn’t get to guess. You already told us!', 'worried', 'kai:sad mika:sad isla:smile malik:smile', 'left', ['Adam and Mika didn’t get to guess, so they felt left out.', 'Let everyone guess, and start with the ones who are lost.']],
          lost: ['isla|Malik and I didn’t get to guess. We’re only sitting here and watching.', 'worried', 'isla:bored malik:bored kai:smile mika:smile', 'left', ['Isla and Malik didn’t get to guess, so they were bored again.', 'Give the quick ones a real question too.']]
        },
        q: {
          left: ['Two children feel left out. What do you do?', [
            ['Ask @name to compare the plants', '@|The plant from the cupboard is taller. But it’s pale, and it can’t stand up.', 'happy', '@:thinking:raise', 'why', 'You asked @name to compare the two plants. So @name was part of the lesson again.'],
            ['Let pairs look at the plants', 'mika|Malik, look! The one from the cupboard is taller, but it’s so thin.', 'happy', 'mika:happy:raise malik:thinking kai:smile isla:smile', 'why', 'You let the children look at the plants in pairs. So they could help each other.'],
            ['Go on with the lesson', '@|Okay. Then I’ll just sit here and wait until it’s over.', 'worried', '@:bored', 'waits', ['Some children couldn’t follow the lesson, so they stopped listening.', 'Stop for one minute, and ask them something.']]]],
          why: ['Why did the plant in the cupboard get tall but weak? Who should explain it?', [
            ['Malik gives Mika a clue', 'mika|Oh! It grew tall to look for light. But with no light it couldn’t make food, so it’s weak.', 'proud', 'mika:excited:raise malik:proud kai:thinking isla:smile', 'check', 'You asked Malik for a clue, not the answer. He had a real job, and Mika got time to think.'],
            ['Adam says what he thinks', 'kai|It got tall to look for light. But it found no light, so it had no food. Is that why it’s weak?', 'excited', 'kai:excited:raise mika:happy isla:smile malik:smile', 'check', 'You let Adam say what he thinks about the plants, and he found the answer. He won’t forget it now.'],
            ['You explain it yourself', 'isla|You said that no light means no food. We could have found that out ourselves.', 'thinking', 'isla:bored malik:bored kai:confused mika:worried', 'told', ['You explained the plants yourself, so Isla and Malik were bored again.', 'Let the class explain it first.']]]],
          waits: ['@name is only waiting for the end now. What do you do?', [
            ['Give @name one of the plants', '@|Whoa, it’s as light as a feather! And the leaves are almost white.', 'happy', '@:surprised:raise', 'why', 'You gave @name one of the plants. So @name had something to find out.'],
            ['Ask @name for a guess', '@|I think it grew so tall because it was looking for light. Is that right?', 'happy', '@:thinking:raise', 'why', 'You asked @name for a guess. That made @name curious again.'],
            ['Say that it’s almost over', '@|Okay. But I still don’t know what this is about.', 'thinking', '@:bored', 'why', ['The lesson was almost over, but @name still wasn’t part of it.', 'Ask one small question, so everyone can join in.'], { again: true }]]],
          told: ['Isla and Malik wanted to find it out themselves. What do you do?', [
            ['Ask them for another example', 'malik|A potato in a dark cupboard! It grows long white arms.', 'proud', 'malik:proud:raise isla:happy kai:surprised mika:smile', 'check', 'You asked Isla and Malik for another example. So they could still find something out themselves.'],
            ['Let them ask the next question', 'isla|What happens if we put the weak plant by the window?', 'happy', 'isla:happy:raise malik:thinking kai:smile mika:smile', 'check', 'You let Isla and Malik ask the next question. That gave them something to think about.'],
            ['Explain it one more time', 'isla|We heard that already. We wanted to find out something new.', 'thinking', 'isla:bored malik:bored kai:smile mika:smile', 'check', ['Isla and Malik knew it already, so hearing it again was boring.', 'Give the quick ones a question of their own.'], { again: true }]]],
          check: ['How do you find out if everyone understands why plants need light?', [
            ['Ask about a plant in a box', 'kai|There’s no light in a box. So it would get tall and weak, like the one from the cupboard!', 'proud', 'kai:proud:raise mika:happy isla:happy malik:smile', 'weak', 'You asked about a plant in a box. Adam’s answer showed that he really understood.'],
            ['Let everyone draw both plants', 'mika|I drew the sun next to the green one. It makes food with the light!', 'excited', 'mika:excited:raise isla:happy kai:happy malik:happy', 'weak', 'You let everyone draw both plants. So you could see that Mika understood, and nobody was bored.'],
            ['Ask “Any questions?”', 'mika|Um, no. I don’t think that I have a question.', 'thinking', 'mika:worried:down', 'um', ['Mika had a question, but she was too shy to ask in front of everyone.', 'Let people draw or write what they think.']]]],
          um: ['Mika looks unsure, but she didn’t ask anything. What do you do?', [
            ['Let everyone write a question', 'mika|Mine is: will the weak plant get better if it gets light now?', 'happy', 'mika:smile:raise kai:smile isla:smile malik:thinking', 'weak', 'You let everyone write down a question. That wasn’t scary, and Mika had a great one.'],
            ['Let them talk in pairs first', 'malik|Mika wants to put the weak plant by the window, so it can make food. Can we?', 'happy', 'malik:happy:raise mika:happy kai:smile isla:smile', 'weak', 'You let the children talk in pairs first. That made it easier for Mika to share her idea.'],
            ['Ask her in front of everyone', 'mika|Um. No, it’s nothing. Can you ask somebody else, please?', 'thinking', 'mika:worried:down', 'weak', ['Everyone looked at Mika, so it was even harder for her to ask.', 'Let people talk in pairs first, or write it down.'], { again: true }]]],
          weak: ['The class wants to know if the weak plant can get better. What do you do?', [
            ['Put it by the window and watch it', 'isla|Then I’ll draw it every day! So we can see it change.', 'happy', 'isla:happy:raise malik:smile', 'end', 'You let the class find it out for themselves. Now they’ll look at the plant every day.'],
            ['Let everyone guess, and then test it', 'malik|I think it gets green again. Let’s see on Friday who is right!', 'happy', 'malik:excited:raise kai:thinking:chin', 'end', 'First everyone guessed, and then you tested it. That’s how scientists do it!'],
            ['Tell them how it’s going to end', 'kai|Oh. Then we don’t need to look at the plant anymore.', 'thinking', 'kai:bored isla:bored', 'spoil', ['The class wanted to find it out, and then they already knew the end.', 'Let people find something out for themselves.']]]],
          spoil: ['Now nobody looks at the plant anymore. What do you do?', [
            ['Ask who wants to look after it', 'kai|Me! And I’ll write down how tall it is every morning.', 'happy', 'kai:happy:raise mika:smile', 'end', 'You asked who wants to look after the plant. Now Adam has a reason to look at it every day.'],
            ['Ask what they still don’t know', 'mika|How long does it take? One day, or one week? Let’s find out!', 'happy', 'mika:happy:raise isla:smile', 'end', 'You asked what they still don’t know. So there was something to find out again.'],
            ['Put it back into the cupboard', 'mika|But it needs light! It’ll only get weaker in there.', 'worried', 'mika:worried:raise', 'end', ['The weak plant needed light, and it went back into the dark.', 'Use what the class just found out.'], { again: true }]]]
        }
      },
      '11-12': {
        skill: 'Creativity', rest: 'time', kind: 'Your plan broke, and you stayed calm and tried something else.', more: 'The next time a plan goes wrong, look around first. What you need may already be there.',
        after: {
          roots: ['mika|That’s my plant you’re all looking at. I took care of it for a whole month.', 'thinking', 'mika:sad:hold malik:excited isla:happy kai:smile', 'mika', 'You turned the broken plant into the lesson. Now they could see the roots, and those are usually hidden.'],
          act: ['isla|I’ll be the roots! Adam, you’re the stem, so you stand on my feet.', 'happy', 'isla:excited:cheer kai:happy malik:happy mika:sad:hold', 'mika', 'You used the class itself as the plant. With only ten minutes, that was a really creative idea.'],
          draw: ['kai|I’ll draw it really big on the board, so everyone can see the roots.', 'happy', 'kai:happy:raise isla:smile malik:smile mika:sad:hold', 'mika', 'You found a simple way to show it with what was still in the room. That’s creative thinking!'],
          grow: ['malik|That’s a cool idea. But a seed doesn’t grow in ten minutes.', 'thinking', 'malik:thinking isla:thinking mika:worried kai:smile', 'slow'],
          book: ['isla|So we just sit here and read? And what about the real plant?', 'worried', 'isla:bored malik:bored mika:sad kai:smile', 'dull', ['The class wanted to see a real plant, but they only got something to read.', 'Look for something that the class can touch or do.']]
        },
        q: {
          slow: ['Malik is right. What do you do with the seeds?', [
            ['Open one and look inside', 'kai|Look at this! There’s already a tiny plant inside the seed!', 'excited', 'kai:surprised:raise isla:excited malik:excited mika:thinking', 'mika', 'You opened a seed with the class. Nobody expected a tiny plant in there!'],
            ['Plant one each, and watch for weeks', 'isla|Does everyone get their own seed? Then I’ll give mine a name.', 'happy', 'isla:happy:raise kai:happy malik:smile mika:thinking', 'mika', 'You let every child plant a seed. Now they can watch the plants for weeks.'],
            ['Talk about seeds until time’s up', 'isla|Are we going to do something with them, or do we only talk?', 'worried', 'isla:bored malik:bored kai:smile mika:sad', 'dull', ['The class only heard about seeds, and they couldn’t do anything with them.', 'Look for something that the class can touch or do.']]]],
          dull: ['They’re getting bored, and there are seven minutes left. What now?', [
            ['Let them act out a plant', 'isla|I’m the roots! Adam, you’re the stem. Hold on to me, but not so hard!', 'excited', 'isla:excited:cheer kai:happy:cheer malik:happy mika:thinking', 'mika', 'The class was bored, so you let them act out a plant. That’s what creative people do.'],
            ['Pass the broken plant around', 'malik|There are tiny hairs on the roots. I’ve never seen that before!', 'excited', 'malik:excited:raise isla:happy kai:happy mika:worried:hold', 'mika', 'You used the broken plant for your lesson. Not many people think of that.'],
            ['Promise them a fun quiz later', 'malik|A quiz? But we wanted to do something with the real plant.', 'thinking', 'malik:worried:down', 'mika', ['The class wanted to do something now, not later.', 'Look for something that the class can touch or do.'], { again: true }]]],
          mika: ['Mika is quiet. She keeps looking at her broken plant. What do you do?', [
            ['Ask what she’d like to do with it', 'mika|Can we put it into a new pot? The roots still look okay.', 'happy', 'mika:smile:raise kai:smile malik:smile', 'time', 'You asked Mika what she’d like to do with her plant. So she felt that her plant is important.'],
            ['Thank her for bringing it', 'mika|I wanted everyone to see it today. And now they did, just not like that.', 'smile', 'mika:smile:hold kai:smile malik:smile', 'time', 'You thanked Mika for bringing the plant. So she could be proud of it.'],
            ['Tell her it’s only a plant', 'mika|Only a plant? I gave it water every single day.', 'worried', 'mika:sad:down kai:worried isla:worried', 'only', ['Mika had looked after that plant for a month, so your words hurt her.', 'When something breaks, ask about the person first.']]]],
          only: ['That hurt her. What do you do?', [
            ['Say sorry and ask about the plant', 'mika|Its name is Fern. And yes, I know that it’s not a real fern.', 'smile', 'mika:smile:hold kai:smile isla:smile', 'time', 'You said sorry and let Mika talk about her plant. That told her it mattered to you.'],
            ['Ask the class to help save it', 'kai|I’ll look for a new pot. Malik, can you get some soil?', 'happy', 'kai:happy:raise mika:smile:down malik:smile isla:smile', 'time', 'You asked the class to help save Mika’s plant. She wasn’t alone with it anymore.'],
            ['Tell her that you’ll buy a new one', 'mika|I don’t want a new one. I took care of this one for a month.', 'thinking', 'mika:sad:down', 'time', ['Mika grew that plant herself, so a new one isn’t the same.', 'When something breaks, ask about the person first.'], { again: true }]]],
          time: ['Two minutes left, and you’re not finished. What do you do?', [
            ['Skip the notes, finish the activity', 'kai|That’s fine. I’ll remember this lesson, even without any notes.', 'proud', 'kai:proud:raise isla:happy malik:happy mika:smile', 'plan', 'You skipped the notes and finished the activity. That’s a lesson the class will remember.'],
            ['Ask them what to keep', 'isla|Let’s keep the part where we do something. We can read the rest tomorrow.', 'happy', 'isla:happy:raise malik:smile mika:smile kai:smile', 'plan', 'You asked the class what to keep in the lesson. So you found out what they liked.'],
            ['Rush through all of it', 'mika|Wait, that was too fast! What did you say about the roots?', 'worried', 'mika:confused:down kai:worried isla:confused malik:confused', 'rush', ['There was too much for the last few minutes, so nobody could follow.', 'When time is short, pick one thing and do it well.']]]],
          rush: ['Nobody can follow. What do you do?', [
            ['Stop, and pick one thing', 'malik|The roots drink the water, and the stem brings it up. Okay, I’ll remember that one.', 'happy', 'malik:smile:raise mika:smile kai:smile isla:smile', 'plan', 'There was too much in the lesson, so you picked one thing. The class will remember it.'],
            ['Say you’ll finish it tomorrow', 'kai|Oh, good. I didn’t understand anything in the last two minutes.', 'smile', 'kai:smile:hold mika:smile isla:smile malik:smile', 'plan', 'You told the class that you’ll finish the lesson tomorrow. So everyone could relax.'],
            ['Write it all on the board', 'kai|That’s so much! I can’t write all of that down in two minutes.', 'thinking', 'kai:worried:hold', 'plan', ['It was still too much for the last few minutes.', 'When time is short, pick one thing and do it well.'], { again: true }]]],
          plan: ['The bell rings. Isla asks, “This wasn’t your real plan today, was it?” What do you tell her?', [
            ['No, I changed it when the plant broke', 'isla|So teachers have to think of something new, too? I thought you always know what’s next.', 'smile', 'isla:surprised:raise', 'end', 'You told Isla the truth about your plan. Now she knows that a plan can change, and it still works out.'],
            ['No. What did you like better today?', 'isla|That we did something with a real plant. In the other plan, we only had to read.', 'happy', 'isla:happy:raise', 'end', 'You asked Isla what she liked better. That helps you with your next lesson.'],
            ['Yes, it was my plan from the start', 'isla|Really? Because you looked pretty surprised when the plant broke.', 'thinking', 'isla:thinking:chin', 'truth', ['Isla had seen that your plan changed, and you didn’t tell her the truth.', 'You can say that something went differently than you planned.']]]],
          truth: ['Isla doesn’t believe you. What do you say now?', [
            ['You’re right. I had to think fast', 'isla|I could tell! But it was a good lesson anyway. Maybe even a better one.', 'happy', 'isla:happy:raise', 'end', 'You told Isla the truth after all. She liked the lesson even more because of it.'],
            ['You noticed that? Tell me what you saw', 'isla|You looked at the plant, then at the clock, and then you had an idea. That was cool!', 'smile', 'isla:smile:raise', 'end', 'You wanted to know what Isla saw. She had watched closely, and she got to say it.'],
            ['Tell her that it doesn’t matter', 'isla|Okay. I just wanted to know how you did that so fast.', 'thinking', 'isla:sad:down', 'end', ['Isla only wanted to know how you did it, and she didn’t get an answer.', 'When someone asks a real question, give a real answer.'], { again: true }]]]
        }
      }
    }
  };

  // Before the story: what is happening, what the problem is, and what the child does first.
  // THE SECOND ACTIVITY of every ready story. It comes before the question with this name.
  // tell = what Ms. Hannah says before it, after = what somebody says when it's done: [who|line, owl, people]
  var ACTS = {
    'math-corner': {
      '6-8': { eight: { title: 'Make a new puzzle', task: { type: 'sharing', apples: 8 }, tell: 'Adam wants to try another one. Can you make a new puzzle for him?', job: 'Put 8 apples in the two baskets, but not the same number. Then Adam can fix it.', after: ['kai|Whoa, that’s 8 apples! Wait, let me think.', 'smile', 'kai:thinking:chin'] } },
      '9-10': { next: { title: 'Check Adam’s page', task: { type: 'page' }, tell: 'Adam did four more on paper. Let’s check his page before he goes out.', job: 'Look at each slice with a ring around it. Is it really the bigger one? Tap the check mark or the question mark.', after: ['kai|Three are right! And 1/4 is smaller than 1/3. Oh, of course.', 'happy', 'kai:happy:raise'] } },
      '11-12': { talk: { title: 'A puzzle for home', task: { type: 'puzzle' }, tell: 'Adam wants to do one more puzzle, all by himself. Let’s make one that he can take home.', job: 'Choose how many apples are in the bag, and how many are next to it. The other side fills up by itself.', after: ['kai|Is this one only for me? Then I’ll do it tonight, and nobody has to wait.', 'smile', 'kai:smile:hold'] } }
    },
    'group-table': {
      '6-8': { rule: { title: 'Show the poster', task: { type: 'order', kids: ['kai', 'zuri', 'mika', 'ravi'], moods: {}, hello: 'Tap the child who talks first.' }, tell: 'The poster is ready! Now the four want to show it to the class.', job: 'Everybody says something about the poster. Who goes first, second, third and fourth?', after: ['ravi|The class liked it! Can we make another one tomorrow?', 'happy', 'ravi:happy:raise kai:smile:down zuri:happy mika:happy'] } },
      '9-10': { next: { title: 'Make two teams', task: { type: 'teams' }, tell: 'They want to do the lemonade stand again. This time, nobody should have to do everything alone.', job: 'Two children carry the cups, and two sell. Tap a face to hear what they say. Then choose.', after: ['zuri|Good. So this time I don’t have to carry all the cups alone.', 'happy', 'zuri:smile:down kai:smile:down mika:happy ravi:smile'] } },
      '11-12': { zuri: { title: 'Check the letters', task: { type: 'letters' }, tell: 'Now everyone has a ticket. Before the trip, you have to check the letters from home.', job: 'Three lines need another look. Tap them, so everyone can come and nobody gets sick.', after: ['mika|Oh no, my dad forgot to sign mine! I’ll ask him tonight.', 'smile', 'mika:surprised:raise kai:smile:down zuri:thinking:down ravi:smile'] } }
    },
    classroom: {
      '6-8': { 'new': { title: 'Words for the plant', task: { type: 'labels' }, tell: 'There are still a lot of hard words on the board. Let’s put them next to the plant.', job: 'Tap a word. Then tap its place next to the plant.', after: ['isla|Now I can read all of them! And I know where they go.', 'happy', 'isla:happy:raise kai:happy mika:happy malik:smile'] } },
      '9-10': { check: { title: 'Set up a fair test', task: { type: 'fair' }, tell: 'Now the class wants to know what water does. You can test that with two new plants.', job: 'Set up the two plants. Only the water can be different, and everything else has to be the same.', after: ['malik|So if one of them gets weak, we’ll know that it’s because of the water.', 'happy', 'malik:happy:raise isla:smile kai:smile mika:thinking'] } },
      '11-12': { time: { title: 'Save Mika’s plant', task: { type: 'repot' }, tell: 'The roots still look okay, so the plant can grow again. Let’s give it a new pot.', job: 'Plant it again, one step after the other. The whole class is watching you.', after: ['mika|It’s standing again! Thank you. I’ll put it by the window.', 'happy', 'mika:happy:cheer kai:happy isla:smile malik:smile'] } }
    }
  };
  var START = {
    'math-corner': {
      '6-8': ['Adam has 6 apples and 2 baskets. Both baskets need the same number of apples.', 'He put 4 in one and 2 in the other. He used all the apples, so he can’t see what is wrong.', 'Make both baskets the same, so Adam can see how.'],
      '9-10': ['Adam has a question: which slice is bigger, 1/2 of a pizza or 1/3 of a pizza?', 'He says 1/3, because 3 is bigger than 2. Really it’s 1/2. But Adam is sure, and he wants to go out and play.', 'Cut one pizza into 2 slices and the other into 3, so Adam can see which slice is bigger.'],
      '11-12': ['Adam has a puzzle. The bag and 3 apples weigh the same as 8 apples. So how many apples are in the bag?', 'The answer is 5, but Adam says 8. He forgot about the 3 apples. The rest of your class is next door. They have finished, and they are waiting for you.', 'Show Adam how to find out what’s in the bag. You can stop after one step and let him try, or show him more.']
    },
    'group-table': {
      '6-8': ['Adam, Zuri, Mika and Ravi are making one poster. They have only one red marker.', 'Adam has the marker and will not share it. The others are waiting.', 'Choose who colors each part. Tap a child, then tap a part.'],
      '9-10': ['These four had a lemonade stand and got 12 coins. Adam had the idea. Zuri sold 6 cups, and the others sold 2 each.', 'Adam wants more coins because it was his idea. Zuri wants more because she sold the most.', 'Share the 12 coins in a way that feels fair to you.'],
      '11-12': ['Your class is going on a trip. A ticket costs 5 coins. Ravi has only 1 coin, and he hasn’t told anyone. The others have 3 or 4.', 'There are 8 extra coins to share. Adam wants to give everyone 2. But then Ravi has only 3, and he can’t go.', 'Share the 8 extra coins. Then the class will ask you about it.']
    },
    classroom: {
      '6-8': ['You are teaching your class how a plant grows. This is new for them.', 'There are a lot of hard words on the board. Adam and Mika are lost, and Isla and Malik are bored.', 'Water the plant, so the class can see it grow.'],
      '9-10': ['You are teaching your class why plants need light.', 'Isla and Malik know it already, so they are bored. Adam and Mika are lost.', 'Ask the children for their guesses. You can ask all four. Then show them both plants.'],
      '11-12': ['Today’s lesson is about plants. Mika grew one at home, and the class was going to look at it.', 'But the pot just fell over and broke. It was nobody’s fault. The class is waiting, and you have only ten minutes.', 'Make a new lesson with two things that are still in the room.']
    }
  };
  // What each ready story is about. Gemini must stay with this, whatever the child types.
  var MAIN = {
    'math-corner': {
      '6-8': 'Adam wants to understand why both baskets need the same number of apples. The teacher helps him find it out by himself. The apples are only for counting.',
      '9-10': 'Adam must really understand why 1/2 is bigger than 1/3, but he is in a hurry to go out and play.',
      '11-12': 'Adam is stuck on the balance puzzle while the rest of the class waits. The teacher helps him without doing it for him.'
    },
    'group-table': {
      '6-8': 'Four children share one red marker for one poster, and everybody must feel included.',
      '9-10': 'Four children must find a fair way to share the 12 coins from their lemonade stand.',
      '11-12': 'The extra coins must be shared so that everyone can go on the trip, without embarrassing Ravi.'
    },
    classroom: {
      '6-8': 'The class must understand how a plant grows. Adam and Mika are lost, and Isla and Malik are bored.',
      '9-10': 'The class must understand why plants need light, and both the quick children and the lost ones must have something to think about.',
      '11-12': 'The plant pot broke, so the teacher needs a new way to teach the lesson, and Mika is sad about the plant.'
    }
  };
  // The owl shows the problem in the picture, one part at a time. The first one is always something to tap.
  // [what she says, what is lit up, where we look, what the close-up starts with]
  // If she talks about SOME of the people in the picture, they are lit up every time.
  // If she talks about everyone, or we look at one person only, nobody is. [] = nothing, the picture stays normal.
  // act = the thing in the room where the activity is
  var ADAM = [50, 285, 560], TOP = '[data-pot]';
  function column(n) { return '[data-column="' + ['kai', 'zuri', 'mika', 'ravi'][n] + '"]'; }
  var SHOW = {
    'math-corner': {
      '6-8': { zoom: 'sharing', tap: 'board', act: 'board', steps: [
        ['Adam is working with apples. Tap the board to see what’s wrong.'],
        ['There are 6 apples and 2 baskets. Both baskets need the same number.', [], 'close'],
        ['Adam put 4 apples in this one.', ['[data-apple="0"]', '[data-apple="1"]', '[data-apple="2"]', '[data-apple="3"]', '[data-basket="1"]'], 'close'],
        ['But only 2 in this one. That’s not the same.', ['[data-apple="4"]', '[data-apple="5"]', '[data-basket="2"]'], 'close'],
        ['Adam used all the apples, so he can’t see what’s wrong.', [], ADAM]] },
      '9-10': { zoom: 'pizzas', tap: 'board', act: 'board', steps: [
        ['Adam has a question about pizza. Tap the board to see it.'],
        ['Here are two pizzas. One gets cut into 2 slices, and the other into 3.', [], 'close'],
        ['Which slice is bigger, 1/2 or 1/3? Adam says 1/3, because 3 is bigger than 2.', [], 'close', [2, 3]],
        ['It’s really 1/2. But Adam is sure, and he wants to go out and play.', [], ADAM]] },
      '11-12': { zoom: 'balance', tap: 'board', act: 'board', steps: [
        ['Adam has a puzzle. Tap the board to see it.'],
        ['This side has a bag and 3 apples.', ['[data-pan="0"]'], 'close'],
        ['This side has 8 apples. The scale is level, so both sides weigh the same.', ['[data-pan="1"]'], 'close'],
        ['So how many apples are in the bag? Adam says 8.', ['[data-take="00"]'], 'close'],
        ['But he forgot these 3 apples. The bag has only 5.', ['[data-take="01"]'], 'close'],
        ['Adam needs your help. But the rest of your class is next door. They’ve finished, and they’re waiting for you.', [], ADAM]] }
    },
    'group-table': {
      '6-8': { tap: 'person-kai', act: 'poster', steps: [
        ['These four are making one poster. Tap Adam to see what’s wrong.'],
        ['There is only one red marker. Adam has it, and he won’t share.', [], [40, 370, 500]],
        ['Zuri, Mika and Ravi are waiting for it.', ['person-zuri', 'person-mika', 'person-ravi']]] },
      '9-10': { zoom: 'split', tap: 'poster', act: 'poster', steps: [
        ['These four had a lemonade stand. Tap the coins to see what they got.'],
        ['They got 12 coins together.', [TOP], 'close'],
        ['It was Adam’s idea, so he wants more coins.', [column(0)], 'close'],
        ['Zuri sold the most cups, so she wants more coins.', [column(1)], 'close'],
        ['Mika and Ravi helped too. So what is fair?', [column(2), column(3)], 'close']] },
      '11-12': { zoom: 'trip', tap: 'poster', act: 'poster', steps: [
        ['Your class is going on a trip. Tap the coins to see the problem.'],
        ['A ticket costs 5 coins. This list shows what everyone has. Only you can see it.', [], 'close'],
        ['Ravi has only 1 coin, and he hasn’t told anyone.', [column(3)], 'close'],
        ['There are 8 extra coins. Adam wants to give everyone 2.', [TOP], 'close'],
        ['But look what happens. Ravi has only 3, so he still can’t go.', [column(3)], 'close', { kai: 2, zuri: 2, mika: 2, ravi: 2 }]] }
    },
    classroom: {
      '6-8': { tap: 'board', act: 'sprout', steps: [
        ['You are teaching how a plant grows. Tap the board to see your lesson.'],
        ['This is new for the class. And there are so many hard words.', [], [316, 14, 500]],
        ['Adam and Mika are lost.', ['person-kai', 'person-mika']],
        ['And Isla and Malik are bored.', ['person-isla', 'person-malik']]] },
      '9-10': { tap: 'board', act: 'sprout', zoom: 'lab', steps: [
        ['You are teaching why plants need light. Tap the board to see your lesson.'],
        ['This is your lesson: a plant needs light to make its food.', [], [316, 14, 500]],
        ['Isla and Malik know this already, so they are bored. Adam and Mika don’t understand it yet.', []],
        ['So you brought two plants to show them. This one stood by the window, so it got light.', ['[data-plant="0"]'], 'close'],
        ['The other one stood in a dark cupboard, so it got no light. Both plants got the same water.', ['[data-plant="1"]'], 'close']] },
      '11-12': { tap: 'sprout', act: 'sprout', steps: [
        ['Today your class was going to look at a real plant. Tap it to see what happened.'],
        ['The pot just fell over and broke. It was nobody’s fault.', [], [0, 110, 360]],
        ['Mika grew this plant at home for the lesson.', ['person-mika']],
        ['The class is waiting, and you have only ten minutes.', []]] }
    }
  };
  function roomFor(id, age) { return Object.assign({}, ROOMS[id], (OLDER[id] || {})[age], { story: STORIES[id][age] }); }
  // Everything we need to know about the story that is playing: the ready one, or the new one Gemini made
  function sceneOf(game) {
    if (game.made) return game.made;
    var room = roomFor(game.place, game.age);
    return Object.assign(room, { told: START[game.place][game.age].join(' '), job: START[game.place][game.age][2], main: MAIN[game.place][game.age], moods: root.TeacherScenes.startMoods(game.place, game.age), plan: SHOW[game.place][game.age] });
  }

  // ---------------------------------------------------------------
  // NEW STORIES
  // We pick the KIND of problem, so the next story is really a different one. Gemini writes the details.
  //   [name, the problem ({A} to {D} are children), what the teacher learns, activity, things to choose from]
  //   pick = two things that can help, order = who goes first, share = give things out
  // ---------------------------------------------------------------
  var KINDS = {
    'math-corner': [
      ['slow-talk', '{A} needs time to find the words, and {B} keeps finishing the sentences for {A}.', 'Give someone time to say it in their own way.', 'order', 'Who do you talk to first?'],
      ['wet-paint', '{A} made something that must dry first, and {B} cannot wait to touch it.', 'Waiting is hard. Help someone wait, and do not only say "wait".', 'pick', ['sandTimer', 'storyBook', 'calendar', 'boardGame', 'bell', 'heartCard']],
      ['silent', '{A} is upset, and will not say why.', 'Do not push. Be there, and let someone talk when they are ready.', 'pick', ['paper', 'cushion', 'heartCard', 'tissueBox', 'storyBook', 'bell']],
      ['new-here', '{A} is new in class today and watches from the side. {B} keeps saying "Come on, just join in!"', 'Someone new needs small steps, not a push.', 'pick', ['nameTag', 'ball', 'puzzle', 'map', 'heartCard', 'megaphone']],
      ['again', '{A} asks the same question for the fifth time, and {B} is getting annoyed about it.', 'Asking again is okay. Find out what is really unclear.', 'order', 'Who do you help first?'],
      ['tear-up', '{A} made one small mistake in something that took a long time, and now wants to throw it all away.', 'Mistakes are part of it. Help someone calm down before you fix anything.', 'pick', ['eraser', 'tape', 'stickers', 'trashCan', 'waterBottle', 'folder']],
      ['let-me', '{A} wants to do something hard without help and is very slow. {B} wants to do it for {A}.', 'Helping is not the same as doing it for someone.', 'order', 'Who do you talk to first?'],
      ['give-up', '{A} is learning something new, like an instrument or a game, and wants to give up after one bad try.', 'Learning takes many small tries.', 'pick', ['guitar', 'starChart', 'headphones', 'medal', 'sandTimer', 'notebook']]
    ],
    'group-table': [
      ['two-stories', 'Something of {A} broke. {B} and {C} both tell it differently, and {D} saw it but is afraid to say so.', 'Hear every side before you decide.', 'order', 'Who do you listen to first?'],
      ['did-it-all', '{A} did nearly all the work for a group project, and then all four were praised the same.', 'Fair is not always the same for everyone. Notice who did the work.', 'share', 'star', 12, 'stars'],
      ['game-rule', 'Everyone wants to play one game, but {A} cannot manage one of its rules.', 'Change the rule, not the child.', 'pick', ['ball', 'jumpRope', 'sandTimer', 'hoop', 'trafficCone', 'dice']],
      ['left-out', '{B}, {C} and {D} already have a group, and {A} is left without one.', 'Make room for someone without embarrassing them.', 'pick', ['nameJar', 'puzzle', 'turnSpinner', 'megaphone', 'coloredPaper', 'boardGame']],
      ['lost-vote', 'The class votes again and again, and the same two, {A} and {B}, lose every time.', 'The biggest group should not always win.', 'order', 'Who may choose first today?'],
      ['no-snack', '{A} has no snack today and says it does not matter. The others have a lot.', 'Help someone without making them feel small.', 'share', 'cookie', 8, 'cookies'],
      ['one-thing', 'There is one thing that everyone wants to use, and the break is very short.', 'Find turns that work for the quiet ones too.', 'order', 'Who goes first?'],
      ['blamed', '{A} was blamed for something, and now it turns out that it was {B}, by accident.', 'Put it right with both: the one who was blamed, and the one who is scared to say it.', 'order', 'Who do you talk to first?']
    ],
    classroom: [
      ['costume', 'The class show starts in ten minutes, and the costume for {A} is missing.', 'Use what you have in a new way.', 'pick', ['blanket', 'coloredPaper', 'sunHat', 'scarf', 'tape', 'paperBag']],
      ['rain', 'It is raining, so the sports day outside cannot happen. {A} and {B} are very sad about it.', 'Keep what matters and change the rest.', 'pick', ['tennisBall', 'yogaMat', 'cushion', 'bowlingPin', 'umbrella', 'medal']],
      ['hurt-arm', '{A} has an arm in a bandage. It is not dangerous, but {A} cannot do what the class planned for today.', 'Change the plan so that everyone can really be part of it.', 'pick', ['stopwatch', 'camera', 'whistle', 'microphone', 'crayons', 'storyBook']],
      ['two-ideas', '{A} and {B} have two opposite ideas for one class project. {C} and {D} do not want to choose.', 'Two ideas can become a third one.', 'pick', ['paintJar', 'cardboardBox', 'glue', 'mindMap', 'camera', 'string']],
      ['goodbye', '{A} is moving away tomorrow. The class wants to give a present, but there is no money.', 'The best present can be something you make.', 'pick', ['pictureFrame', 'coloredPaper', 'crayons', 'string', 'jar', 'camera']],
      ['no-power', 'The film for today’s lesson does not work, and the class was looking forward to it.', 'You can teach the same thing in another way.', 'pick', ['flashlight', 'puppet', 'map', 'coloredPaper', 'microphone', 'storyBook']],
      ['half-gone', 'Half of the things for today’s craft lesson are missing. {A} and {B} already started, and {C} and {D} have nothing.', 'Look at old things with new eyes.', 'pick', ['eggCarton', 'button', 'newspaper', 'leaf', 'yarn', 'paperPlate']],
      ['stage-fright', '{A} made something great, but is too scared to show it to the class.', 'There is more than one way to share what you made.', 'pick', ['microphone', 'mask', 'camera', 'easel', 'puppet', 'envelope']]
    ]
  };
  // Our own start for every kind. Used when Gemini does not write one, so there is always a new story.
  // name: [title, three lines for the owl, what nobody has said yet]
  var OWN_START = {
    'slow-talk': ['Let Me Finish', '{A} has something to tell the class.', '{A} needs time to find the words, but {B} says them first.', 'Now {A} has stopped talking.', '{A} was going to share good news.'],
    'wet-paint': ['The Wet Painting', '{A} painted a big picture, and it is still wet.', '{B} wants to touch it right now.', '{A} is scared that it will be ruined.', 'The painting is a present for someone at home.'],
    'silent': ['A Quiet Morning', '{A} always talks a lot, but today {A} is very quiet.', 'I asked what is wrong, and {A} just looked down.', 'I think {A} needs you.', '{A} had a fight with a friend before school.'],
    'new-here': ['The First Day', 'Today is the first day in our class for {A}.', '{B} keeps saying, “Come on, just join in!”', 'But {A} only watches from the side.', '{A} is scared to say a name wrong.'],
    'again': ['One More Time', '{A} asked the same question again. That is five times now.', '{B} is annoyed and said, “We know that already!”', '{A} looks down and still does not get it.', '{A} does not know one of the words in the answer.'],
    'tear-up': ['One Small Mistake', '{A} worked on this drawing all morning.', 'Then one line went wrong.', 'Now {A} wants to throw it all away.', '{A} wanted it to be perfect for the wall.'],
    'let-me': ['I Can Do It', '{A} wants to cut out a hard shape without help.', 'It takes a long time, and {B} wants to do it for {A}.', '{A} holds the paper tight and says no.', '{A} did it at home once and was very proud.'],
    'give-up': ['Too Hard', '{A} is learning a new song on the guitar.', 'The first try sounded funny.', 'Now {A} says, “I will never play again.”', '{A} heard someone laugh, but it was about something else.'],
    'two-stories': ['Who Broke It?', 'The clay cup that {A} made is broken.', '{B} says one thing, and {C} says something else.', '{D} saw it, but is afraid to tell.', 'The cup fell when the table was bumped by accident.'],
    'did-it-all': ['The Big Poster', '{A} made nearly all of the group poster.', 'Then I said “Well done!” to all four of them.', 'Now {A} is quiet, and I think I missed something.', '{B} wanted to help, but did not know how.'],
    'game-rule': ['The Hopping Game', 'Everyone wants to play the hopping game.', 'But {A} cannot hop on one leg.', '{A} says, “I will just watch.” That does not look like fun.', '{A} practiced at home, and it did not work.'],
    'left-out': ['A Group of Three', '{B}, {C} and {D} made a group.', '{A} has no group and is looking at the floor.', 'They did not see it. Can you help?', 'The three thought that {A} wanted to work alone.'],
    'lost-vote': ['The Same Two Again', 'We voted for a game, and {A} and {B} lost again.', 'That is the fourth time.', '{C} and {D} are happy, but {A} does not want to vote anymore.', '{A} and {B} have a game that nobody knows yet.'],
    'no-snack': ['Snack Time', 'It is snack time, and {A} has no snack today.', '{A} says it does not matter.', '{B}, {C} and {D} have a lot, and they saw it.', '{A} left the snack on the kitchen table and feels silly.'],
    'one-thing': ['Only One Ball', 'Recess is very short today, and there is only one ball.', '{B} and {C} both shout, “Me first!”', '{A} wants it too, but says nothing.', '{A} waited yesterday too, and never got a turn.'],
    'blamed': ['It Was Not Me', 'Everyone thought that {A} lost the class key.', 'Now {B} found it in a coat pocket.', '{A} is mad, and {B} is scared to say it.', '{B} put it there by accident.'],
    'costume': ['The Missing Costume', 'Our show starts in ten minutes!', 'The costume for {A} is gone.', '{A} is nearly crying. What can we use?', 'It is still at home on a chair.'],
    'rain': ['Sports Day in the Rain', 'Today is sports day, but it is raining hard.', '{A} and {B} waited for this all week.', 'We have to stay inside. What can we do here?', '{A} practiced for the race every day.'],
    'hurt-arm': ['One Arm Today', '{A} has one arm in a bandage. It will be fine soon.', 'But today we want to build a big tower.', '{A} says, “Then I can’t do anything.”', '{A} had the best idea for the tower.'],
    'two-ideas': ['Two Big Ideas', '{A} wants to make a loud play for our project.', '{B} wants to make a quiet book.', '{C} and {D} do not want to choose.', '{A} and {B} both want to tell about the same animal.'],
    'goodbye': ['The Last Day', '{A} is moving to a new town tomorrow.', 'We want to give a present, but we have no money.', '{A} is trying not to look sad.', '{A} is scared that we will forget.'],
    'no-power': ['The Movie Stopped', 'We wanted to watch a movie about the sea.', 'But the screen stays black.', '{A} and {B} are sad. They wanted to see the whales.', '{C} knows a lot about whales, but did not say so.'],
    'half-gone': ['Half the Things', 'We want to make paper animals.', 'But half of the paper is missing. {A} and {B} have some.', '{C} and {D} have nothing, and they are waiting.', '{D} keeps old boxes at home to build with.'],
    'stage-fright': ['Behind the Door', '{A} wrote a great story.', 'Now it is time to read it out, but {A} is too scared.', 'The class is waiting, and {A} hides the paper.', '{A} would like it if someone else read the first line.']
  };
  var LESSON = { 'math-corner': 'being patient with someone', 'group-table': 'being fair to everyone', classroom: 'finding a new way when the plan does not work' };
  var SEATS = { 'math-corner': ['table-left', 'table-middle'], 'group-table': ['seat-1', 'seat-2', 'seat-3', 'seat-4'], classroom: ['desk-1', 'desk-2', 'desk-3', 'desk-4'] };
  // The safety check may refuse a whole story because of these, so Gemini never gets to pick them
  var SMALL_PARTS = ['marbles', 'beads', 'button', 'coin', 'magnet', 'string', 'stapler', 'tweezers', 'testTube', 'beaker', 'toyHammer', 'clothespins', 'paperClip', 'chessPiece', 'egg', 'mushroom'];
  // The child who plays is the teacher. A story that turns them into a pupil is thrown away.
  var PUPIL = /\b(your (teacher|classmates?|homework|parents?|mom|mum|dad)|you are (late|new|stuck|a (pupil|student))|solve (it|this|the (puzzle|problem|sum)) yourself)\b/i;

  // Which kinds were played, oldest first. Only the names of the kinds are kept, in this browser.
  var PLAYED = 'kidventure-teacher-kinds', played = [];
  function playedKinds() { try { played = JSON.parse(root.localStorage.getItem(PLAYED)) || played; } catch (e) { /* private window: we remember them until the page is closed */ } return Array.isArray(played) ? played : (played = []); }
  function remembered(name) { played = playedKinds().filter(function (k) { return k !== name; }).concat(name).slice(-40); try { root.localStorage.setItem(PLAYED, JSON.stringify(played)); } catch (e) { /* see above */ } }
  // When a child has played every kind in a room, Gemini may make up a new kind too, so the stories never run out.
  // We still choose the skill, the children and the activity.
  function ownKind(place) {
    var task = mix(KINDS[place])[0], known = KINDS[place].map(function (k) { return k[1].replace(/\{[A-D]\}/g, 'a child'); });
    return ['', 'Make up a new small problem in class for {A}' + (place === 'math-corner' ? ' and {B}' : ', {B}, {C} and {D}') + '. The child has already played these, so it must be a different problem: ' + known.join(' / '), 'One clear thing about ' + LESSON[place] + '.'].concat(task[3] === 'share' ? ['order', 'Who do you help first?'] : task.slice(3));
  }
  // A kind comes back only when all the others in this room were played
  function nextKind(place) {
    var old = playedKinds(), fresh = KINDS[place].filter(function (k) { return old.indexOf(k[0]) === -1; });
    if (!fresh.length && Math.random() < 0.5) return ownKind(place);
    return mix(fresh.length ? fresh : KINDS[place].slice().sort(function (a, b) { return old.indexOf(a[0]) - old.indexOf(b[0]); }).slice(0, 1))[0];
  }

  // The room for a new story: the one with the most kinds left, and not the same room twice in a row if we can help it
  function nextRoom(last) {
    var old = playedKinds(), left = {}, ids = mix(Object.keys(KINDS));
    ids.forEach(function (id) { left[id] = KINDS[id].filter(function (k) { return old.indexOf(k[0]) === -1; }).length; });
    return ids.sort(function (a, b) { return (a === last) - (b === last) || left[b] - left[a]; })[0];
  }

  // Who is in the new story, and what the activity is.
  // What is always true after the work with the hands, whatever the child chose
  function doneBy(task) {
    var n = (task.kids || []).map(function (id) { return NAMES[id]; });
    return task.type === 'share' ? 'All ' + task.total + ' ' + task.item + 's are given out now, the way the child chose. Nobody shares them out again. Never say how many somebody has, or that somebody has none.' :
      task.type === 'order' ? 'The child put ' + n.join(', ').replace(/, ([^,]*)$/, ' and $1') + ' in an order, and they were all asked in this order. Who comes first is decided. Never say who was first.' :
        'The child picked two things from the room, and they are being used now. Never say which things.';
  }
  function newPlot(place, age) {
    var kind = nextKind(place);
    var many = place === 'math-corner' ? (/\{B\}/.test(kind[1]) ? 2 : 1) : 4;
    var cast = mix(root.KidventureKids.list.map(function (k) { return k.id; })).slice(0, many);
    var problem = kind[1].replace(/\{([A-D])\}/g, function (x, l) { return NAMES[cast['ABCD'.indexOf(l)]]; });
    var task = kind[3] === 'pick' ? { type: 'pick', hello: 'Pick two things that can help.', items: kind[4], job: 'Pick two things from the room that can help.' } :
      kind[3] === 'order' ? { type: 'order', hello: 'Tap the children in the order you want.', kids: cast, job: kind[4] + ' Put the children in order.' } :
        { type: 'share', hello: 'Tap a child to give them one.', kids: cast, item: kind[4], total: kind[5], job: 'Share the ' + kind[5] + ' ' + kind[6] + ' in a way that feels fair to you.' };
    return { kind: kind[0], problem: problem, lesson: kind[2], cast: cast, task: task };
  }

  // Our own start, made the same way as the ones from Gemini
  function ownStart(game, plot) {
    var own = OWN_START[plot.kind], kids = plot.cast.map(function (id) { return { who: id, mood: 'thinking' }; });
    if (!own) return null;
    function fill(t) { return t.replace(/\{([A-D])\}/g, function (x, l) { return NAMES[plot.cast['ABCD'.indexOf(l)]]; }); }
    kids[0].mood = 'sad';
    return checkStart({ title: own[0], scene: own.slice(1, 4).map(fill), facts: own.slice(1, 4).map(fill).join(' '), why: fill(own[4]), goals: ['Notice how ' + NAMES[plot.cast[0]] + ' feels, and find out why.', plot.lesson, 'Think about what to do the next time this happens.'], kids: kids, items: plot.task.items, props: [] }, game, plot);
  }

  function startPrompt(game, plot) {
    var place = root.TeacherScenes.places.filter(function (p) { return p.id === game.place; })[0], names = plot.cast.map(function (id) { return NAMES[id]; });
    var most = { '6-8': 10, '9-10': 15, '11-12': 22 }[game.age];
    return BASE.seenFirst(HEADER + 'WRITE THE START OF A NEW STORY. It is about ' + LESSON[game.place] + '.\n\n' +
      'THE PROBLEM: ' + plot.problem + '\nWHAT THE TEACHER LEARNS: ' + plot.lesson + '\n' + skillText(game.place, game.age) + 'The problem gives the teacher a reason to use all three, but no sentence names a skill.\nTell exactly this problem, made real with a few details of your own: what the thing is, and why it matters to them today. Use ordinary things from a school day that every child knows. The simpler the story, the better.\n' +
      (game.told.length ? 'THE LAST NEW STORIES WERE ABOUT: ' + game.told.join(' / ') + '. This one must feel really different.\n' : '') +
      '\nWHO IS IN THE STORY: only ' + plot.cast.map(function (id) { return id + ' = ' + NAMES[id] + ' (' + (HE.indexOf(id) !== -1 ? 'he' : 'she') + ', ' + root.KidventureKids.list.filter(function (k) { return k.id === id; })[0].about + ')'; }).join('; ') + '. And Ms. Hannah, who tells it. No other names.\nThey all sit in ' + place.where.toLowerCase() + ' right now.\n' +
      'IT MUST BE SAFE: a normal school day. Nobody is in danger or ill, no violence, nothing scary, nothing that could hurt someone, no religion or politics, no brands, no film or game characters.\n' +
      'THEN THE CHILD DOES THIS: "' + plot.task.job + '" So the start must lead to it, and the problem must still be open.\n' +
      '\nFILL IN THESE FIELDS IN THIS ORDER. Each one follows from the ones before it, and they never disagree.\n' +
      'title: 2 to 4 words.\n' +
      'facts: 2 or 3 sentences for yourself. What really happened: who did what, how, and what each child wants now. There is one cause behind it all, and it could really happen in this room. The teacher finds this step by step.\n' +
      'why: that one cause, in one sentence. It is a small, human reason that nobody has said yet. The teacher can find it out by asking.\n' +
      'key: the one word from "why" that gives the reason away. In the example below it is "smear". Nobody says this word before, and no field above tells what somebody thinks, believes or is afraid of.\n' +
      'issue: the problem as everyone in the room can see it, in one plain sentence of ' + most + ' words at most. It says what one child wants or does, and why this does not work for the others. A child who hears only this sentence can say what the problem is and who needs help. It does not tell the cause.\n' + BASE.LEFT +
      'scene: 3 sentences that Ms. Hannah says to the teacher who plays, one after the other. First what the children are doing, and with what. Then what went wrong, as someone in the room would see it. Then the issue, said to the teacher in a natural way. A child who hears only these three sentences knows everything that THE PROBLEM says, and nothing in them is about something else. Each one is one sentence of ' + most + ' words at most, tells something that the others do not, and says the names of the children it is about.\n' +
      'goals: 3 short steps towards "left" that the teacher should reach after the work with the hands. In order: what gets found out about it, what gets decided or done about it, and what shows that it is solved. After each one the story is in a new place.\n' +
      'kids: how each of them looks now. mood is one of ' + root.KidventureKids.moods.map(function (m) { return m.id; }).join(', ') + '. Someone with a problem never smiles.\n' +
      (plot.task.type === 'pick' ? 'items: 6 different things from the list. 3 of them could really help here in different ways, and 3 are less useful but not silly.\n' : '') +
      'props: at most 2 things from the list that this story is about, or an empty list.\nLIST: ' + root.TeacherScenes.props.filter(function (p) { return p.kind === 'small' && ((root.CareerProps || {})[p.id] || [])[4] !== 'room' && SMALL_PARTS.indexOf(p.id) === -1 && root.TeacherScenes.fits(p.id, game.age); }).map(function (p) { return p.id; }).join(', ') + '\n' +
      BASE.EXAMPLE + '\n' + BASE.WHOLE + CLEAR + 'LANGUAGE: ' + LANGUAGE[game.age] + '\nNo emojis. No exclamation marks unless someone is really excited. Never call the teacher "Teacher" or give them a name: say "you".\n' +
      '\nReturn only JSON in this form:\n{"title":"","facts":"","why":"","key":"","issue":"","part":"","left":"","scene":["","",""],"goals":["","",""],"kids":[{"who":"' + plot.cast[0] + '","mood":"worried"}],' + (plot.task.type === 'pick' ? '"items":["","","","","",""],' : '') + '"props":[""]}');
  }

  // Gives back a story that can be played, or null
  function checkStart(data, game, plot) {
    if (!data || typeof data !== 'object') return null;
    function list(x) { return Array.isArray(x) ? x : []; }
    var T = root.TeacherScenes, title = clean(data.title, 40).replace(/[."“”]/g, ''), names = plot.cast.map(function (id) { return NAMES[id]; });
    var told = [], scene = list(data.scene).map(function (t) { return clean(t, 190); }).map(fresh).filter(function (t) { return /^["“‘']?[A-Z0-9]/.test(t) && /[.!?]["”’']?$/.test(t); }).slice(0, 3), goals = list(data.goals).map(function (t) { return clean(t, 160); }).filter(Boolean).slice(0, 4), all = scene.join(' ');
    // Gemini sometimes says a sentence twice. The owl says it once.
    function fresh(t) { return (t.match(/[^.!?]+[.!?]*["”’]?\s*/g) || []).filter(function (one) { var key = one.toLowerCase().replace(/[^a-z0-9]/g, ''), is = key && told.indexOf(key) === -1; told.push(key); return is; }).join('').trim(); }
    var issue = clean(data.issue, 190); if (!issue || !names.some(function (n) { return says(issue, n); })) issue = all;
    if (!title || scene.length < 2 || goals.length < 2 || PUPIL.test(all)) return null;
    function says(text, name) { return new RegExp('\\b' + name + '\\b').test(text); }
    if (!says(all, names[0])) return null;
    if (Object.keys(NAMES).some(function (id) { return plot.cast.indexOf(id) === -1 && says(all, NAMES[id]); })) return null; // someone who is not in the picture
    var ok = root.KidventureKids.moods.map(function (m) { return m.id; }), moods = {};
    plot.cast.forEach(function (id) { moods[id] = 'thinking'; });
    list(data.kids).forEach(function (k) { if (k && plot.cast.indexOf(k.who) !== -1 && ok.indexOf(k.mood) !== -1) moods[k.who] = k.mood; });
    if (/happy|smile|proud|excited/.test(moods[plot.cast[0]])) moods[plot.cast[0]] = 'worried';
    var task = Object.assign({}, plot.task, { moods: moods }), items = [];
    if (task.type === 'pick') {
      list(data.items).concat(plot.task.items, ['paper', 'pencilPot', 'notebook', 'tape', 'cushion', 'bell', 'storyBook']).forEach(function (id) {
        if (typeof id === 'string' && items.length < 6 && items.indexOf(id) === -1 && T.fits(id, game.age)) items.push(id);
      });
      task.items = mix(items);
    }
    var props = T.checkPlan({ place: game.place, fresh: true, props: list(data.props).slice(0, 2).map(function (id) { return typeof id === 'string' ? { item: id } : null; }) }, game.age).props.map(function (p) { return { item: p.item, spot: p.spot }; });
    var first = names[0], ready = roomFor(game.place, game.age).story;
    return {
      title: title, cast: plot.cast, main: issue === all ? all : ((plot.kind ? plot.problem + ' ' : '') + issue), facts: clean(data.facts, 420) || all, left: clean(data.left, 220), steps: goals, moods: moods, props: props, task: task, job: task.job, told: all + ' ' + task.job, secret: clean(data.why, 200),
      story: { skill: ready.skill, kind: 'You listened to ' + first + ', and you kept trying to help. That was kind!', more: ready.more },
      // the same rule for the light as in the ready stories: some of the children = lit, everyone = not lit
      plan: { steps: scene.map(function (t) { var some = plot.cast.filter(function (id) { return says(t, NAMES[id]); }); return [t, some.length < plot.cast.length ? some.map(function (id) { return 'person-' + id; }) : []]; }) }
    };
  }
  // ---------------------------------------------------------------
  // THE SKILLS. Every room and age has its main skill (skill in STORIES) and these two mini skills. New stories use the same ones.
  // [name, how a teacher shows it]
  // ---------------------------------------------------------------
  var MAIN_HOW = { Patience: 'gives people time, and helps without doing it for them', Fairness: 'finds a way that is right for everyone, and not only for the loud ones', Creativity: 'finds a new way when the first one does not work' };
  var MINI = {
    'math-corner': {
      '6-8': [['Giving small hints', 'gives a small hint and not the answer'], ['Cheering someone up', 'sees that somebody is sad, and helps them want to try again']],
      '9-10': [['Asking good questions', 'asks what somebody thinks before explaining anything'], ['Trying another way', 'shows it differently when words do not help']],
      '11-12': [['Knowing when to step back', 'helps a little and then lets the other person go on alone'], ['Building confidence', 'helps somebody trust themselves again']]
    },
    'group-table': {
      '6-8': [['Noticing who is left out', 'sees who has no turn or says nothing'], ['Listening', 'asks what is wrong and waits for the answer']],
      '9-10': [['Listening to both sides', 'hears everybody before deciding'], ['Making a plan together', 'lets the group agree on what happens next time']],
      '11-12': [['Being honest kindly', 'tells the truth in a way that hurts nobody'], ['Protecting feelings', 'helps somebody without embarrassing them in front of others']]
    },
    classroom: {
      '6-8': [['Noticing who needs help', 'sees the child who is lost or quiet'], ['Not giving up', 'tries again when something did not work']],
      '9-10': [['Including everyone', 'gives every child a real part in it'], ['Letting others think', 'lets the children find the answer or the idea themselves']],
      '11-12': [['Staying calm', 'thinks first when something goes wrong'], ['Choosing what matters most', 'decides what must happen now and what can wait']]
    }
  };
  function skillText(place, age) {
    var main = STORIES[place][age].skill, mini = MINI[place][age];
    return 'THE SKILLS OF THIS STORY. They are fixed. Main skill: ' + main + ', the teacher ' + MAIN_HOW[main] + '. Mini skill 1: ' + mini[0][0] + ', the teacher ' + mini[0][1] + '. Mini skill 2: ' + mini[1][0] + ', the teacher ' + mini[1][1] + '. ';
  }
  var LEVELS = { yes: 'you’ve got it', partly: 'you’re getting there', 'not yet': 'let’s keep trying' };
  var NAMES = { kai: 'Adam', zuri: 'Zuri', mika: 'Mika', ravi: 'Ravi', isla: 'Isla', malik: 'Malik', noor: 'Noor', finn: 'Finn', luna: 'Luna', diego: 'Diego', imani: 'Imani', bao: 'Bao', anya: 'Anya', tama: 'Tama', yara: 'Yara' };
  var HE = ['kai', 'ravi', 'malik', 'finn', 'diego', 'bao', 'tama'];

  // ---------------------------------------------------------------
  // WHAT WE TELL GEMINI
  // ---------------------------------------------------------------
  var HEADER = 'You write a short, warm story for a children\'s website. The child who plays is the teacher today. Ms. Hannah, a kind owl, stands in the room and talks to the child. Write in American English, with the words and the spelling that children in the United States use.\nTHE CHILD IS THE TEACHER, NEVER THE PUPIL. Never ask the child to solve school work, and never test what they know. Every question is about what to do for the people in the room.\n\n';
  var TEACHER = 'WHAT THE STORY IS ABOUT: the work of a real teacher in a classroom. Seeing who needs help, finding out what somebody does not understand, explaining it in another way, helping without doing it for them, making it fair, keeping a lesson going, and deciding what comes first. Being kind is how the teacher does the job, never the job itself. No quarrels at home and no family secrets.\n';
  // Names that this story may use: who is in the picture, and whoever our own words talk about
  function stranger(text, cast) { return Object.keys(NAMES).some(function (id) { return cast.indexOf(id) === -1 && new RegExp('\\b' + NAMES[id] + '\\b').test(text); }); }
  function about(id) { return NAMES[id] + ' (' + (HE.indexOf(id) !== -1 ? 'he' : 'she') + ', a child)'; }
  // What this job is about. Everything else, the safety check too, comes from career-story-base.js, which every job uses.
  var BASE = root.CareerStoryBase.create({
    // One finished story, so Gemini sees how the parts fit together. It never takes over what happens in it
    example: { start: {"title":"The Rolled-Up Poster","facts":"The class hangs up its posters today. Yara’s sleeve touched the wet paint and made a smear next to her volcano. She wants her poster on the wall, but she keeps it rolled up.","why":"Her sleeve made a smear in the paint, and she thinks that everybody will laugh at it.","issue":"Yara doesn’t want to hang up her poster, so the wall has an empty place.","part":"All the other posters hang on the wall now.","left":"Yara would like to see her poster on the wall, but she doesn’t dare to show it.","scene":["The class is hanging up posters about volcanoes.","Yara holds her poster and doesn’t unroll it.","Now there is an empty place on the wall, and Yara says that it can stay empty."],"goals":["Find out what is wrong with the poster.","Help Yara to do something about the smear.","The poster hangs on the wall, and Yara is happy with it."]},
      rest: {"plan":"The teacher finds out about the smear. So Yara isn’t lazy or stubborn, she is afraid that the others laugh. The teacher helps her to turn the smear into something, because then it’s her own idea. The poster hangs on the wall, and Yara likes it.","opens":{"who":"yara","mood":"sad","line":"The wall looks nice. But mine can’t go up there."},"q1ask":"Yara holds her poster tight. How do you find out what is wrong with it?","q1good1":{"say":"Ask to see it, just you two","who":"yara","mood":"worried","line":"Only you, okay? My sleeve made this smear, and now they’ll all laugh.","you":"You looked at the poster alone with Yara. So she could show you the smear."},"q1good2":{"say":"Ask what she painted on it","who":"yara","mood":"thinking","line":"A volcano. But my sleeve made a smear next to it, and they’ll laugh.","you":"You asked Yara about her picture. Then she told you about the smear too."},"q1wrong":{"say":"Hang it up for her","who":"yara","mood":"cross","line":"No, don’t! I said that I don’t want to!","you":"You wanted to hang up the poster for Yara. She got cross, because nobody had asked her.","tip":"Ask first, before you do something with a thing that isn’t yours."},"q1fixAsk":"Yara has taken her poster back. What do you do?","q1fix1":{"say":"Say sorry and ask her why","who":"yara","mood":"sad","line":"It’s okay. My sleeve made a smear, and I don’t want them to laugh.","you":"You said sorry to Yara and asked her. Then she told you the reason."},"q1fix2":{"say":"Sit down next to her and wait","who":"yara","mood":"worried","line":"Okay, look. My sleeve made a smear here, and they’ll all laugh.","you":"You gave Yara time. When she was ready, she showed you the smear."},"q2ask":"Yara thinks that everybody will laugh at the smear. How do you help her?","q2good1":{"say":"Ask what the smear looks like","who":"yara","mood":"surprised","line":"Like smoke! I can paint more of it. Volcanoes have smoke!","you":"You asked Yara what she saw in the smear. That’s how she got her idea."},"q2good2":{"say":"Tell her about a smear of yours","who":"yara","mood":"smile","line":"You turned yours into a cloud? Then I’ll turn mine into smoke!","you":"You told Yara about your own smear. So she knew that it happens to everybody."},"q2wrong":{"say":"Say that nobody will see it","who":"yara","mood":"sad","line":"But I can see it from the door! It can’t go up like that.","you":"You told Yara that nobody would see the smear. She knew that this wasn’t true.","tip":"Don’t make a problem smaller than it is. Ask what could help."},"q2fixAsk":"Yara still looks at the smear. What do you do?","q2fix1":{"say":"Ask how she could change it","who":"yara","mood":"happy","line":"I could turn it into smoke. Volcanoes have smoke!","you":"You let Yara find her own way to change the smear."},"q2fix2":{"say":"Give her paint and some time","who":"yara","mood":"proud","line":"Look, I turned it into smoke! Now it belongs there.","you":"You gave Yara paint and time, and she made something new."},"q3ask":"The smear is smoke now, and there is a place on the wall. What do you do next?","q3good1":{"say":"Ask Yara where it should hang","who":"yara","mood":"happy","line":"Right in the middle! Now I like it even more than before.","you":"You let Yara choose the place. Then she was happy to hang up her poster."},"q3good2":{"say":"Let her tell how she did it","who":"yara","mood":"proud","line":"I told them how the smoke got there. Now it hangs in the middle!","you":"You let Yara tell the class about the smoke, and she was proud of it."},"q3wrong":{"say":"Start the next lesson","who":"yara","mood":"confused","line":"But my poster is ready now! Can’t it go up?","you":"You went on with the next lesson. Yara was ready, and she had to wait.","tip":"When someone is ready at last, take a moment for them."},"q3fixAsk":"Yara stands there with her poster. What do you do?","q3fix1":{"say":"Stop and hang it up together","who":"yara","mood":"happy","line":"It’s up! You can see the smoke from the door.","you":"You stopped the lesson and hung up the poster with Yara."},"q3fix2":{"say":"Ask two friends to help her","who":"yara","mood":"smile","line":"They held it straight for me. Now the wall is full!","you":"You asked friends to help, and Yara’s poster found its place."},"more":"When something goes wrong, ask what else it could become."} },
    stake: 'It is about learning, working or taking part together in this class. ',
    who: 'teacher', owl: 'Ms. Hannah', names: NAMES, people: 'class|teacher|pupils?|students?',
    our: 'our class', here: 'in our class', doNext: 'What will you do as the teacher?', last: 'for these children', one: 'a child', One: 'The child', them: 'these children',
    act: 'PUT IT RIGHT. The reason is known, and the teacher acts on it. The children begin to do their part.', arePeople: 'CHILDREN ARE PEOPLE, NOT REACTIONS',
    story: 'the story is about people and what they need from each other, so a thing never becomes the problem.', life: 'the child\'s own life', after: ' When the main problem is solved, it is the one last useful thing for these children.',
    alone: function (age) { return (age === '6-8' ? '' : ' From the words alone nobody can tell which one is best.') + ' They are about the same length.'; },
    waits: ['', ''], letters: 22000, about: about, stranger: stranger, notPlayer: PUPIL,
    start: function (g) { return HEADER + skillText(g.place, g.age) + '\nNever name a skill in the story.\n' + TEACHER; },
    scene: sceneText, also: alsoText, fields: pictureFields, form: pictureForm
  });
  var MOST_TURNS = BASE.MOST_TURNS, LANGUAGE = BASE.LANGUAGE, CLEAR = BASE.CLEAR, sameWords = BASE.sameWords, faceFor = BASE.faceFor, has = BASE.has, ask = BASE.ask, hurts = BASE.hurts, isPrivate = BASE.isPrivate;
  function clean(x, most) { return BASE.clean(typeof x === 'string' ? x.replace(/\bKai\b/gi, 'Adam') : x, most); }

  // The story of this job in the form that the baseline reads
  function tale(game) {
    var room = sceneOf(game);
    return { game: game, age: game.age, place: game.place, offers: [], offered: game.offered,
      info: { cast: room.cast, main: room.main, left: room.left || '', facts: room.facts, truth: game.twist, goals: room.steps, did: game.did, waits: !game.did, words: { start: [['teacher', room.told]], after: [], job: room.job } },
      known: game.log.map(function (l) { return l.fact; }).filter(Boolean),
      now: { who: (game.now || {}).speaker, ask: (game.now || {}).question, stands: (game.now || {}).stands },
      log: game.log.map(function (l) { return { question: l.question, choice: l.choice, typed: l.typed, kind: l.kind, off: l.off, reply: l.reply ? (NAMES[l.speaker] || 'Ms. Hannah') + ' said: ' + l.reply : '' }; }) };
  }
  function dull(step, game) { return step.finished || step.still ? '' : BASE.dull({ ask: step.question, choices: step.choices, says: step.reply, kind: step.answer }, tale(game)); }

  // answer = what the child just picked or typed. ending = true when the story stops here.
  function makePrompt(game, answer, ending) { return BASE.storyPrompt(tale(game), answer, ending); }
  // The usual things in a classroom, and everything that this story talks about
  var USUAL = 'cookies,basket,waterBottle,redMarker,blueMarker,greenMarker,yellowMarker,crayons,pencilPot,glue,paper,drawing,notebook,storyBook,blocks,puzzle,ball,teddy,puppet,bell,sandTimer,nameJar,heartCard,gift,tissueBox,star,magnifier,plant,wateringCan,stickyNotes,nameTag,tape,cardboardBox,envelope,stickers,clock,boardGame,coloredPaper,pictureFrame'.split(',');
  function usual(id, game, room) {
    var word = id.replace(/([A-Z])/g, ' $1').toLowerCase().split(' ').pop().replace(/e?s$/, '');
    return USUAL.indexOf(id) !== -1 || JSON.stringify(game.props).indexOf('"' + id + '"') !== -1 || new RegExp('\\b' + word, 'i').test(room.told + ' ' + room.facts + ' ' + (game.did || '') + ' ' + game.log.map(function (l) { return l.choice + ' ' + l.reply; }).join(' '));
  }
  // The room, and what may stand in it
  function sceneText(g) {
    var game = g.game, room = sceneOf(game);
    return '\n' + root.TeacherScenes.forAI(game.place, game.age, Boolean(game.made), room.cast).split('PLAN FORMAT')[0]
      .replace(/(SKILLS THIS STORY MUST TEACH|READER): [^\n]*\n/g, '').replace(/\b([a-z]+) \(/g, function (all, id) { return has(NAMES, id) ? NAMES[id] + ' (' : all; })
      .replace(/(SMALL PROPS [^:]*: )(.*)\.\n/, function (x, head, names) { return head + names.split(', ').filter(function (id) { return usual(id, game, room); }).join(', ') + '.\n'; });
  }
  function alsoText(g) {
    var game = g.game, moods = sceneOf(game).moods, m = {}; Object.keys(moods).forEach(function (id) { m[NAMES[id] || id] = moods[id]; });
    return 'HOW THEY FEEL AT THE START: ' + JSON.stringify(m) + '\n' + (game.played ? 'THE CHILD ALSO TAPPED SOMETHING IN THE ROOM, AND THIS HAPPENED: ' + JSON.stringify(game.played) + '\n' : '');
  }
  function hasBoard(game) { return game.place === 'classroom' && game.age === '6-8' && !game.made; }
  function pictureFields(g) {
    var game = g.game;
    return 'kids: the faces of the others, if this changed how they feel. teacher: the face of Ms. Hannah. props: the full list of extra things in the room now' + (game.props.length ? ' (now: ' + JSON.stringify(game.props) + ')' : ' (now: none)') + '. Only add one when your words need it. A seated child cannot hold a big thing.\n' +
      (hasBoard(game) ? 'board: "simple" if the board now has a clear three-step drawing, or else "".\n' : '') +
      'newThing: "" nearly always. Only if the story truly needs one small, safe object that is not in the lists, write its name in 1 to 3 words.\n';
  }
  function pictureForm(g) { return '"teacher":"smile","kids":[{"who":"' + NAMES[g.info.cast[0]] + '","mood":"","arms":"","holds":""}],"props":[{"item":"","spot":""}],' + (hasBoard(g.game) ? '"board":"",' : '') + '"newThing":""'; }

  // ---------------------------------------------------------------
  // CHECKING WHAT GEMINI SENDS BACK
  // ---------------------------------------------------------------
  function splitLine(line) { var cut = line.indexOf('|'); return cut === -1 ? ['teacher', line] : [line.slice(0, cut), line.slice(cut + 1)]; }

  // 'kai:happy:cheer mika:sad' as { kai: { mood, arms }, mika: { mood } }. A fourth part '-' means empty hands.
  function peopleFrom(text, left) {
    var out = {};
    text.split(' ').filter(Boolean).forEach(function (bit) {
      var p = bit.split(':'), who = p[0] === '@' ? left : p[0];
      out[who] = Object.assign({}, out[who], { mood: p[1], arms: p[2] || undefined }, p[3] ? { holds: null } : {});
    });
    return out;
  }

  // Gives back a safe step, or null when it cannot be used
  function checkStep(data, game, last, answered, typed) {
    if (!data || typeof data !== 'object') return null;
    data = JSON.parse(JSON.stringify(data).replace(/\bKai\b/g, 'Adam'));
    var room = sceneOf(game), s = BASE.checkStep(data, tale(game), answered ? { typed: Boolean(typed) } : null, last);
    if (!s) return null;
    // The story stands still: our own words, and the same question again
    if (s.still) return { still: true, answer: s.kind, reply: s.says, speaker: 'teacher', mood: s.mood, people: {}, question: game.now.question, choices: game.now.choices.slice(), finished: false, fact: '', solved: false, open: '', wants: '', does: clean(data.does, 160), newThing: '' };
    var step = { reply: s.says, speaker: s.who, finished: Boolean(last), question: s.ask || '', choices: mix(s.choices || []), answer: s.kind, wants: clean(data.wants, 160), open: clean(data.open, 160), does: clean(data.does, 160), fact: s.fact || '', stands: s.stands || '', solved: Boolean(s.solved) };
    if (last) { step.good = s.good; step.missed = s.missed; step.next = s.next; step.understood = s.level; step.skill = room.story.skill;
      // A last answer that hurt somebody, or a question at the end: Ms. Hannah helps on, so the ending is calm
      if (s.who !== 'teacher' && (/^(mistake|unkind)$/.test(s.kind) || /\?/.test(s.says))) step.help = 'I’ll help ' + NAMES[s.who] + ' with the rest now. We help each other in this class.'; }
    var asked = {};
    (Array.isArray(data.kids) ? data.kids : []).forEach(function (k) { if (!k || typeof k !== 'object') return; var id = room.cast.filter(function (c) { return c === k.who || NAMES[c] === k.who; })[0]; if (id) asked[id] = k; });
    var moods = root.KidventureKids.moods.map(function (m) { return m.id; }), arms = root.KidventureKids.arms;
    step.people = {};
    Object.keys(asked).forEach(function (who) {
      var k = asked[who], out = {};
      if (moods.indexOf(k.mood) !== -1) out.mood = k.mood;
      if (arms.indexOf(k.arms) !== -1) out.arms = k.arms;
      if (typeof k.holds === 'string' && game.place !== 'classroom') {
        var ok = root.TeacherScenes.props.filter(function (p) { return p.id === k.holds && p.kind === 'small' && p.age <= +game.age.split('-')[1]; })[0];
        if (ok) out.holds = k.holds; else if (k.holds === '' || k.holds === 'none') out.holds = null;
      }
      step.people[who] = out;
    });
    if (s.who !== 'teacher') {
      var talks = step.people[s.who] = step.people[s.who] || {};
      if (s.mood !== talks.mood && /cheer|raise|wave/.test(talks.arms || '')) delete talks.arms;
      talks.mood = s.mood;
    }
    step.mood = s.who === 'teacher' ? s.mood : root.TeacherScenes.teacherMoods.indexOf(data.teacher) !== -1 ? data.teacher : 'smile';
    if (Array.isArray(data.props)) step.props = root.TeacherScenes.checkPlan({ place: game.place, fresh: Boolean(game.made), props: data.props }, game.age).props.map(function (p) { return { item: p.item, spot: p.spot }; });
    if (data.board === 'simple' && !game.made && game.place === 'classroom' && game.age === '6-8') step.board = 'simple';
    step.newThing = clean(data.newThing, 40);
    return step;
  }
  function mix(list) { for (var i = list.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = list[i]; list[i] = list[j]; list[j] = t; } return list; }

  // ---------------------------------------------------------------
  // THE SCREENS
  // options: age, top(label, action), onNav(), save({title, choices, outcome}), test
  // ---------------------------------------------------------------
  var running = null;
  function stop() { if (running) running.end(); running = null; }

  function start(box, options) {
    stop();
    var o = options, T = root.TeacherScenes, scene = null, game = null, alive = true, lastTwist = {}, newTitles = [];
    var age = ['6-8', '9-10', '11-12'].indexOf(o.age) !== -1 ? o.age : '6-8';
    var safe = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    function $(s) { return box.querySelector(s); }
    var Listener = root.SpeechRecognition || root.webkitSpeechRecognition, ear = null;
    function quiet() { var e = ear; ear = null; if (e) e.abort(); }
    function hush() { if (root.speechSynthesis) root.speechSynthesis.cancel(); }
    function closeScene() { hush(); quiet(); root.scrollTo({ top: 0, behavior: 'instant' }); if (game && game.waits) game.waits.scene.stop(); if (scene) scene.stop(); scene = null; game = null; }
    function frame(label, action, side, big) {
      box.innerHTML = '<div class="cq-screen">' + o.top(label, action) + '<div class="story-two"><div class="story-stage"></div><div class="story-side' + (big ? ' is-big' : '') + '" aria-live="polite">' + side + '</div></div>' + (o.test ? '<div class="story-test"></div>' : '') + '</div>';
      o.onNav();
      var rooms = $('[data-nav-action="rooms"]'); if (rooms) { rooms.onclick = pick; }
    }
    // The whole owl, with what she says in a bubble
    function whole(mood) { return T.teacherFace(mood || 'smile').replace(/viewBox="[^"]*"/, 'viewBox="-14 -14 268 246"'); }
    function owl(words, mood) { return talk('teacher', words, mood); }
    // Whoever is talking, with the words in a bubble
    function talk(who, words, mood) {
      return '<div class="story-owl' + (who === 'teacher' ? '' : ' is-child') + (String(words).length > 100 ? ' is-wordy' : '') + '">' + (who === 'teacher' ? whole(mood) : child(who, mood)) + '<div class="story-bubble"><b>' + (NAMES[who] || 'Ms. Hannah') + '</b><p>' + safe(words) + '</p></div></div>';
    }
    function child(who, mood) { return root.KidventureKids.svg(who, { mood: mood || 'smile' }).replace(/viewBox="[^"]*"/, 'viewBox="-148 -157 336 368"'); } // wide enough for every child, arm and little sign
    function moodOf(me, who) { return who === 'teacher' ? me.now.mood : (me.moods[who] || 'smile'); }

    function door() {
      closeScene();
      frame('Back to Jobs', 'select', '<h1>This is Room 2B.</h1><p>Your class is waiting for you.</p><button type="button" class="button button-yellow button-large" data-open>Open the door</button>', true);
      var going = false;
      scene = T.play($('.story-stage'), 'door', { onTap: function () {
        if (going) return; going = true;
        setTimeout(function () { var s = alive && $('.story-stage svg'); if (s) s.classList.add('zooming'); }, 650);
        setTimeout(function () { if (alive && $('[data-open]')) pick(); }, 1050);
      } });
      $('[data-open]').onclick = function () { if (!going) $('[data-thing=door]').dispatchEvent(new MouseEvent('click', { bubbles: true })); };
    }

    function pick() {
      closeScene();
      var places = T.places.filter(function (p) { return p.bubble; });
      box.innerHTML = '<div class="cq-screen">' + o.top('Back to Jobs', 'select') +
        '<div class="story-hello">' + whole('happy') + '<div><h1>Where should we start?</h1><p>You’re the teacher today! I’m Ms. Hannah, your helper. Pick a room.</p></div></div>' +
        '<div class="story-rooms">' + places.map(function (p, i) {
          return '<button type="button" class="story-room" data-room="' + p.id + '"><span class="story-room-picture" aria-hidden="true">' + small(p) + '</span><b>' + p.bubble + '</b><span>' + roomFor(p.id, age).about + '</span></button>';
        }).join('') + '</div><div class="story-new"><p>Want something different?</p><button type="button" class="button button-yellow" data-new>Make a new story</button></div>' +
        (o.test ? '<div class="story-test"><b>Test view.</b> Children do not see this. Two new stories play by themselves with the real Gemini. This uses about 20 Gemini answers.<br><button type="button" class="button button-white button-small" data-self>Play 2 test stories</button> <span data-tell role="status"></span></div>' : '') + '</div>';
      if (o.test) $('[data-self]').onclick = function () {
        var b = this, spot = $('.story-test'); b.disabled = true;
        playItself(function (t) { if (spot.isConnected) spot.querySelector('[data-tell]').textContent = t; }).catch(function (e) { return 'The test stopped: ' + e.message; }).then(function (words) {
          if (!alive || !spot.isConnected) return;
          b.disabled = false; spot.querySelector('[data-tell]').textContent = 'Done.';
          if ($('[data-summary]')) { $('[data-copy]').remove(); $('[data-summary]').remove(); }
          spot.insertAdjacentHTML('beforeend', ' <button type="button" class="button button-white button-small" data-copy>Copy the report</button><pre data-summary>' + safe(words) + '</pre>');
          copies(words);
        });
      };
      o.onNav();
      $('[data-new]').onclick = function () { create(nextRoom()); };
      box.querySelectorAll('[data-room]').forEach(function (b) { b.onclick = function () { room(b.getAttribute('data-room')); }; });
    }

    // A little picture of the room. The children only smile here, so it does not tell the story.
    function small(p) {
      var plan = T.checkPlan({ place: p.id, people: ROOMS[p.id].cast.map(function (who, i) { return { who: who, spot: SEATS[p.id][i], mood: 'smile' }; }) }, age);
      var div = document.createElement('div'); div.innerHTML = T.svg(p.id, { plan: plan, age: age });
      div.querySelectorAll('.scene-tag').forEach(function (t) { t.remove(); });
      div.querySelectorAll('[tabindex],[role],[data-tap],[data-thing]').forEach(function (t) { ['tabindex', 'role', 'data-tap', 'data-thing', 'aria-label', 'style'].forEach(function (a) { t.removeAttribute(a); }); t.classList.remove('scene-tap'); });
      return div.innerHTML;
    }

    function room(id, again) {
      closeScene();
      var twists = roomFor(id, age).twists.filter(function (t) { return t !== lastTwist[id]; });
      var me = open(id, { twist: twists[Math.floor(Math.random() * twists.length)], moods: T.startMoods(id, age), phase: again ? 'act' : 'show' });
      lastTwist[id] = me.twist;
      if (again) scene.act(SHOW[id][age].act); else show();
    }

    // Everything about a story that has just started
    function blank(id) { return { place: id, age: age, twist: '', moods: {}, phase: 'show', arms: {}, log: [], offered: [], solved: false, page: 0, now: null, props: [], art: null, busy: '', played: '', did: '', result: null, left: '', past: [], seen: {}, line: null, ready: false, inside: false, draft: '', problem: '', saved: '', didJob: {}, job: '', steps: null }; }
    // What the picture tells us
    function hooks(me) {
      return {
        age: age, names: { kai: 'Adam' }, fresh: Boolean(me.plan), plan: me.plan,
        onZoom: function (title) { me.inside = Boolean(title); },
        onDone: function (result) { me.result = result; if (game === me) show(); },
        onSteps: function (steps) { me.steps = steps; if (steps && game === me && me.phase === 'act') show(); },
        onSay: function (words, mood, who) {
          if (game !== me) return; // this story waits, and the child looks around
          if (me.phase === 'act') { hush(); me.first = !me.line; me.line = [who, words, mood]; show(); return; }
          me.played = words;
          if ($('[data-back]')) { $('.story-owl').outerHTML = talk(who, words, mood); return; }
          var typing = $('.story-idea input'); if (typing) me.draft = typing.value;
          hush(); quiet();
          $('.story-side').innerHTML = talk(who, words, mood) + '<button type="button" class="button button-yellow" data-back>Back to the room</button>';
          $('[data-back]').onclick = function () { scene.back(); show(); };
        }
      };
    }

    // SKIP STORY. The child looks around in the room and picks what to try. The story and its picture wait exactly where they were
    var SKIP = '<button type="button" class="button button-white button-small" data-skip>Skip story</button>';
    var TRY = { 'math-corner': { '6-8': 'Share the apples', '9-10': 'Cut the pizzas', '11-12': 'Use the scale' }, 'group-table': { '6-8': 'Finish the poster', '9-10': 'Share the coins', '11-12': 'Help with the tickets' }, classroom: { '6-8': 'Water the plant', '9-10': 'Compare the two plants', '11-12': 'Make a new lesson' } };
    function skip(me) {
      hush(); quiet(); var typing = $('.story-idea input'); if (typing) me.draft = typing.value;
      var stage = $('.story-stage'), fun = Object.assign(blank(me.place), { phase: 'free', moods: T.startMoods(me.place, age) });
      fun.waits = { me: me, stage: stage, scene: scene }; fun.tried = me.tried = me.tried || {}; game = fun;
      freshRoom(fun); root.scrollTo({ top: 0, behavior: 'instant' }); show();
    }
    // Every activity starts in a tidy room
    function freshRoom(me) {
      var old = $('.story-stage'), now = document.createElement('div'); now.className = 'story-stage'; if (scene !== me.waits.scene) scene.stop();
      old.parentNode.replaceChild(now, old); me.inside = false; me.line = null; me.result = null; scene = T.play(now, me.place, hooks(me));
      if (me.phase === 'free') { scene.close(sceneOf(me).plan.act); scene.change({}); } // the activity of the story is only on the list, and not in the picture
    }
    function unskip(me) {
      var w = me.waits; hush(); quiet(); scene.stop(); scene = w.scene; game = w.me; $('.story-stage').parentNode.replaceChild(w.stage, $('.story-stage'));
      root.scrollTo({ top: 0, behavior: 'instant' }); show();
    }
    function freeRoom(me, side) {
      var acts = ACTS[me.place][age], jobs = [{ id: '', title: TRY[me.place][age] }].concat(Object.keys(acts).map(function (k) { return { id: k, title: acts[k].title }; })), any = jobs.some(function (j) { return me.tried[j.id]; });
      var words = any ? 'A check mark means you’ve already done it. You can do it again, pick something else, tap something in the room, or go back to the story.' : 'Look around! Tap something in the room, or pick what you want to do.';
      side.innerHTML = talk('teacher', words, 'smile') + '<div class="story-choices">' + jobs.map(function (j, i) { return '<button type="button" class="story-choice" data-try="' + i + '">' + safe(j.title) + (me.tried[j.id] ? '<svg class="story-did" viewBox="0 0 24 24" role="img" aria-label="done"><path d="M5 12.5l5 5L19 7.5"/></svg>' : '') + '</button>'; }).join('') + '</div>' +
        tools((root.speechSynthesis ? READ : '') + '<button type="button" class="button button-white button-small" data-unskip>Back to the story</button>');
      side.querySelectorAll('[data-try]').forEach(function (b) { b.onclick = function () { tryJob(me, jobs[+b.getAttribute('data-try')].id); }; });
      $('[data-unskip]').onclick = function () { unskip(me); };
      if ($('[data-read]')) $('[data-read]').onclick = function () { say([words].concat(jobs.map(function (j) { return j.title; }))); };
    }
    function tryJob(me, id) {
      hush(); me.phase = 'act'; me.job = id; me.steps = null; freshRoom(me); root.scrollTo({ top: 0, behavior: 'instant' });
      if (id) { scene.act('task', ACTS[me.place][age][id].task); show(); return; }
      scene.act(sceneOf(me).plan.act);
    }
    function endTry(me) { hush(); if (me.result) me.tried[me.job || ''] = true; me.phase = 'free'; me.job = ''; freshRoom(me); root.scrollTo({ top: 0, behavior: 'instant' }); show(); }
    box.addEventListener('click', function (e) { if (e.target.closest('[data-skip]') && game && !game.waits && !game.busy && !game.stuck) skip(game); });

    // Puts the room on the page. more = what is special about this story
    function open(id, more) {
      var me = game = Object.assign(blank(id), more);
      frame('Other rooms', 'rooms', '');
      scene = T.play($('.story-stage'), id, hooks(me));;
      return me;
    }

    // ---- A new story. We pick what it is about, not the child: they do not know the job yet.
    function create(id) {
      closeScene();
      var cast = mix(root.KidventureKids.list.map(function (k) { return k.id; })).slice(0, SEATS[id].length);
      var me = open(id, { phase: 'new', plan: seated(id, cast, {}, []), told: newTitles });
      write(me);
    }
    function seated(id, cast, moods, props) {
      return T.checkPlan({ place: id, fresh: true, people: cast.map(function (who, i) { return { who: who, spot: SEATS[id][i], mood: moods[who] || 'smile' }; }), props: props }, age);
    }
    // Gemini writes the start. Our code picks the problem and checks what comes back.
    function write(me) {
      hush(); quiet(); me.busy = 'I’m thinking of a new story for you.'; me.problem = ''; show();
      var began = Date.now(), plot, prompt, late = false, spare = null; // spare = the first start, when it can be played and a better one takes too long
      // Two tries, each with another problem. Not longer than MAKE_MS, because then our own start is used.
      function one(again) {
        plot = newPlot(me.place, age); prompt = startPrompt(me, plot);
        var mine = plot;
        return ask(prompt, '').then(function (r) {
          if (r.ok && r.data && Array.isArray(r.data.scene)) r.data.scene = r.data.scene.map(function (l) { return BASE.plain(l); });
          var made = r.ok ? checkStart(r.data, me, mine) : null;
          if ((!made || BASE.told(r.data, mine.cast)) && again && !late && !/log in/i.test(r.error || '')) { var first = made ? { made: made, begun: prompt, kind: mine.kind, why: '', raw: r.data } : null; spare = first; return one(false).then(function (second) { return second.made || !first ? second : first; }); }
          return { made: made, begun: prompt, kind: mine.kind, why: r.ok ? 'Gemini answered, but the story could not be used.' : r.error, raw: r.data };
        });
      }
      var slow = new Promise(function (done) { setTimeout(function () { late = true; done(spare || { made: null, why: 'Gemini took too long.' }); }, MAKE_MS); });
      Promise.race([one(true), slow]).then(function (r) {
        if (!alive || game !== me) return;
        me.busy = ''; me.test = { gemini: Boolean(r.made), why: r.why, time: Date.now() - began, prompt: prompt, raw: r.raw };
        // No answer at all: a new story could not go on either, so the child can play the ready one right away
        if (!r.made && !r.raw && r.why !== 'Gemini took too long.' && !/log in/i.test(r.why || '')) { me.stuck = { words: 'I can’t think of a new story right now. Do you want to play this one?', again: function () { write(me); } }; if (me.inside) { ready('I can’t think of a new story right now. Come back when you are done.', 'worried', 'Back to the room'); return; } show(); return; }
        if (!r.made && /log in/i.test(r.why || '')) { me.stuck = { words: r.why, again: function () { write(me); } }; show(); return; }
        if (!r.made) { while (!plot.kind) plot = newPlot(me.place, age); r = { made: ownStart(me, plot), kind: plot.kind, begun: startPrompt(me, plot) }; r.raw = { title: r.made.title, facts: r.made.facts, why: r.made.secret, left: 'What is still open is the reason behind it, and what is good from now on.', scene: r.made.told, goals: r.made.steps }; }
        if (r.kind) remembered(r.kind);
        newTitles = newTitles.concat(r.made.title + ' (' + r.made.plan.steps[0][0] + ')').slice(-4);
        me.made = r.made; if (r.made && r.raw && r.begun) { me.writing = BASE.writeWhole({ prompt: r.begun, data: Object.assign({ did: doneBy(r.made.task), job: r.made.task.job }, r.raw), age: age, cast: r.made.cast, opens: true }).then(function (w) { me.whole = w; return w; }); } me.twist = r.made.secret; me.moods = Object.assign({}, r.made.moods); me.props = r.made.props; me.phase = 'show'; me.shown = 0;
        me.cast = r.made.cast; me.seats = seated(me.place, me.cast, me.moods, me.props);
        scene.change({ people: { teacher: { mood: 'thinking' } } }, me.seats);
        if (me.inside) {   // the child is drawing on the board: do not take it away
          ready('Your new story is ready! Come when you are done.', 'happy', 'Start the story');
          return;
        }
        root.scrollTo({ top: 0, behavior: 'instant' }); show();
      });
    }
    // The child is busy inside something, like the board: tell them, and let them come back themselves
    function ready(words, mood, button) {
      $('.story-side').innerHTML = owl(words, mood) + '<button type="button" class="button button-yellow" data-back>' + button + '</button>';
      $('[data-back]').onclick = function () { scene.back(); show(); };
      if (o.test) test(game);
    }
    function stuck(me, side) {
      side.innerHTML = owl(me.stuck.words, 'worried') + '<button type="button" class="button button-yellow" data-try>Try again</button><button type="button" class="button button-white" data-ready>Play this story</button>';
      $('[data-try]').onclick = function () { var again = me.stuck.again; me.stuck = null; again(); };
      $('[data-ready]').onclick = function () { room(me.place); };
    }
    // After the activity Gemini goes on from what the child did there
    function beginNew(me) {
      var note = me.result.note;
      me.now = { question: me.made.job, reply: '', speaker: 'teacher', people: {}, choices: [], mood: 'thinking' };
      me.result = null; me.phase = 'story'; me.played = '';
      scene.close('task'); scene.back(); scene.change({}, me.seats);
      (function go() { me.busy = 'Let’s see what happens.'; show(); next(me, { text: note, typed: false }); me.stuck = { words: 'I lost my words for a moment.', again: go }; })();
      root.scrollTo({ top: 0, behavior: 'instant' });
    }

    // The child is done with the activity. What they did there decides how the story starts.
    function begin(me) {
      if (me.made) { beginNew(me); return; }
      var story = sceneOf(me).story, first = story.after[me.result.key];
      hush(); me.left = me.result.who; me.did = me.result.note; me.result = null; me.phase = 'story'; me.played = '';
      scene.close(sceneOf(me).plan.act);
      enterStep(me, moment(me, first));
      root.scrollTo({ top: 0, behavior: 'instant' });
    }
    // The second activity is done: somebody says something, and then the question comes
    function endJob(me) {
      var a = ACTS[me.place][age][me.job], line = splitLine(a.after[0]), id = me.job; hush(); me.didJob[id] = true; me.phase = 'story'; me.job = ''; me.result = null; me.line = null; me.steps = null;
      scene.close('task'); var step = { speaker: line[0], reply: line[1], mood: a.after[1], people: peopleFrom(a.after[2], me.left), choices: [], question: '' };
      askReady(me, step, id); enterStep(me, step); root.scrollTo({ top: 0, behavior: 'instant' });
    }
    function named(me, text) { return text.replace(/@name/g, NAMES[me.left] || ''); }
    // One step of the ready story. c = [who|line, owl, people, next moment, feedback, extra]
    function moment(me, c) {
      var story = sceneOf(me).story, line = splitLine(c[0]), q = story.q[c[3]], extra = c[5] || {};
      remember(me, c[4]); if (extra.again) me.past[me.past.length - 1].again = true;
      var step = { speaker: line[0] === '@' ? me.left : line[0], reply: named(me, line[1]), mood: c[1], people: peopleFrom(c[2], me.left), choices: [], question: '', props: extra.props };
      if (extra.fair) step.things = { 'basket-1': { apples: extra.fair }, 'basket-2': { apples: extra.fair } };
      if (q) askReady(me, step, c[3]); else feedback(me, step);
      return step;
    }
    function remember(me, words) { if (words) me.past.push([].concat(words).map(function (t) { return named(me, t); })); }
    function askReady(me, step, id) {
      var q = sceneOf(me).story.q[id];
      me.seen[id] = true; step.node = id; step.question = named(me, q[0]);
      if (ACTS[me.place][age][id] && !me.didJob[id]) step.job = id; // first the activity, and then this question
      step.list = mix(q[1].slice()); step.choices = step.list.map(function (c) { return named(me, c[0]); });
    }
    // The ending without Gemini: every choice of ours has its own feedback
    // A new story gets words that fit every story, not the ones of the ready story in this room
    var ANY_STORY = { '6-8': ['You stayed with your class and kept trying. That was kind!', 'Next time, ask one more question first. Then you know what a friend needs.'], '9-10': ['You stayed with your class and kept looking for a way to help.', 'Next time, ask one more question before you decide. It shows you what someone needs.'], '11-12': ['It wasn’t easy, and you kept looking for a way to help your class.', 'Next time, ask one more question before you decide. It often shows what someone really needs.'] };
    function feedback(me, step) {
      var story = me.made ? { skill: sceneOf(me).story.skill, kind: ANY_STORY[age][0], more: ANY_STORY[age][1] } : sceneOf(me).story, good = me.past.filter(function (f) { return f.length === 1; }), all = me.past.filter(function (f) { return f.length === 2; }), poor = all[all.length - 1], hard = all;
      // every mistake, in the order of the story. With more than three, leave out the ones that came right after another mistake
      if (hard.length > 3) hard = all.filter(function (f) { return !f.again; }).concat(all.filter(function (f) { return f.again; })).slice(0, 3).sort(function (a, b) { return me.past.indexOf(a) - me.past.indexOf(b); });
      step.hard = hard.map(function (f) { return f[0]; }); step.tips = hard.map(function (f) { return f[1]; }).filter(function (t, i, l) { return l.indexOf(t) === i; });
      step.finished = true; step.skill = story.skill;
      step.good = good.length ? good[good.length - 1][0] : poor ? 'You kept going until the end, even when it got hard. Now you know what you can try next time.' : story.kind;
      step.missed = poor ? poor[0] : '';
      step.next = poor ? step.tips[0] : story.more;
      step.understood = !me.past.length || me.mixed ? '' : !poor ? 'yes' : good.length ? 'partly' : 'not yet';
    }
    function enterStep(me, step) {
      me.offered = me.offered.concat((step.choices || []).filter(function (c) { return me.offered.indexOf(c) === -1; })); me.page = 0; me.now = step; me.draft = ''; me.problem = '';
      Object.keys(step.people || {}).forEach(function (who) { if (step.people[who].mood) me.moods[who] = step.people[who].mood; });
      picture(me, step);
      show();
    }

    // Asks Gemini for the next step, and once more if it is not good enough
    function getStep(me, answer, last) {
      if (me.writing && me.whole === undefined) return me.writing.then(function () { return getStep(me, answer, last); });
      var w = me.whole, told = w && BASE.wholeStep(w, answer, last ? { full: me.log.filter(function (l) { return !l.off; }).length + 1 >= MOST_TURNS + 3 } : null, me.log.length ? null : w.opens);
      if (told) return Promise.resolve({ step: checkStep(told, me, last, Boolean(answer), false), why: '', raw: told, prompt: '' });
      if (answer && answer.typed && BASE.ownCheck(answer.text) && me.now.choices.length) {
        var safe_ = checkStep({ answer: BASE.ownCheck(answer.text) }, me, false, true, true);
        return Promise.resolve({ step: safe_, why: '', raw: 'Our own check. Gemini was not asked.', prompt: '' });
      }
      var prompt = makePrompt(me, answer, last) + (w && answer ? BASE.wholeHint(w, last, answer.typed ? answer.text : '') : '');
      function one(again, first, why) {
        return ask(prompt + (why ? '\n\nYOUR FIRST TRY WAS NOT GOOD ENOUGH: ' + why : ''), answer && answer.typed ? answer.text : '').then(function (r) {
          var step = r.ok ? checkStep(w && answer ? BASE.wholeTyped(w, r.data, last, answer.typed && BASE.newWords(answer.text, tale(me)), answer.typed ? answer.text : '') : r.data, me, last, Boolean(answer), Boolean(answer && answer.typed)) : null;
          if (step && again && step.answer === 'unkind' && step.speaker === 'teacher') return one(false, null, 'After something unkind, one of the children speaks, not Ms. Hannah.'); // the child must say how it feels, not the owl
          if (r.ok && !step && again) return one(false, null, 'Fields were missing, or somebody was named who is not in the story. Fill in every field.');
          var weak = step && again && answer && !w ? dull(step, me) : '';
          if (weak) return one(false, { step: step, why: '', raw: r.data, prompt: prompt }, weak);
          if (!step && first) return first; // the second try failed, so the first one is good enough
          return { step: step, why: r.ok ? 'Gemini answered, but parts were missing.' : r.error, raw: r.data, prompt: prompt };
        });
      }
      return one(true);
    }
    function wrote(me, answer, step, off) {
      me.log.push({ question: me.now.question, open: me.now.open || '', choices: (me.now.choices || []).slice(), choice: /^(real|help)$/.test(step.answer) ? '(something about their own life)' : step.answer === 'unsafe' ? '(something unsafe)' : step.answer === 'private' ? '(something private)' : answer.text, typed: Boolean(answer.typed), off: off, reply: step.reply, speaker: step.speaker, face: step.speaker === 'teacher' ? step.mood : ((step.people || {})[step.speaker] || {}).mood || me.moods[step.speaker], kind: step.answer || '', fact: step.fact || '', wants: step.wants || '', does: step.does || '' });
      if (root.CareerSounds && /mistake|unkind/.test(step.answer)) root.CareerSounds.play('oops'); // this answer didn't help
    }

    // Sends the answer, then shows the next step
    function next(me, answer, early, end) {
      var turns = me.log.filter(function (l) { return !l.off; }).length + 1;
      if (answer && answer.typed && me.log.length >= 24) { early = true; answer = null; } // long enough: end it kindly
      // A ready story goes on with our own words after our own answers, like in the other jobs. An idea of the child changes it, with Gemini.
      var most = (!me.made && sceneOf(me).story.most) || 0, ours = !me.made && answer && !answer.typed && pickedFrom(me, answer.text),
          full = Boolean(most && answer && !ours && turns >= most);
      var last = !ours && (early || full || (Boolean(answer) && (Boolean(end) || (me.solved && !(answer.typed && me.whole)) || turns >= MOST_TURNS + (me.whole ? 3 : 0)))), began = Date.now();
      // After Gemini failed once in this story, ready choices no longer wait for it
      var job = ours ? Promise.resolve({ step: null, why: 'Our own story.', prompt: '' }) : me.ready && !me.made && !last && !(answer && answer.typed) ? Promise.resolve({ step: null, why: me.why, prompt: '' }) : getStep(me, answer, last);
      return job.then(function (r) {
        if (!alive || game !== me) return;
        if (r.step && !last && answer && answer.typed && me.whole && me.whole.finish) { me.whole.finish = false; return next(me, answer, false, true); }
        me.busy = '';
        me.test = { gemini: Boolean(r.step), why: r.why, time: Date.now() - began, prompt: r.prompt, raw: r.raw };
        if (!r.step && answer && answer.typed) {   // keep the idea, so the child can change it
          var own = /kid-friendly|safety check|log in/i.test(r.why) ? null : unkindStep(me, answer.text);
          if (own) {
            me.log.push({ question: me.now.question, open: me.now.open || '', choices: (me.now.choices || []).slice(), choice: own.label, typed: true, reply: own.reply, speaker: own.speaker, face: own.people[own.speaker].mood, kind: 'unkind' });
            if (root.CareerSounds && /mistake|unkind/.test('unkind')) root.CareerSounds.play('oops'); // this answer didn't help
            remember(me, own.words); me.played = ''; enterStep(me, tooMean(me) ? takeOver(me, own) : own); return;
          }
          me.draft = answer.text;
          me.problem = /idea or photo/i.test(r.why) ? 'I can’t use those words in our story. Can you say it in another way?' : /kid-friendly|safety check|log in/i.test(r.why) ? r.why : 'I got stuck, not you. Press Go to try again.';
          show(); return;
        }
        if (!r.step && me.made && !me.log.length) { me.failed = true; show(); return; } // nothing happened yet: try again
        me.failed = false; me.stuck = null;
        if (!r.step && !last && answer && me.now.gemini && !me.missed) {   // one missed answer: let the child pick again
          me.missed = true; me.problem = 'I didn’t catch that. Please pick again.';
          show(); return;
        }
        me.missed = false;
        var step = r.step || readyStep(me, answer, early || full);
        // The last answer hurt somebody: the story does not end like that. The child can put it right first.
        if (r.step && last && !early && !full && turns < MOST_TURNS + (me.whole ? 3 : 0) && /^(mistake|unkind)$/.test(step.answer)) { me.solved = false; me.busy = 'Let’s see what happens.'; show(); return next(me, answer, false); }
        step.gemini = Boolean(r.step);
        var off = Boolean(step.still);
        if (off) sameQuestion(me, step); // eating the apple does not change the story
        if (r.step && answer) {   // Gemini goes on, but our own feedback is kept in case it stops answering
          var ours = !answer.typed && pickedFrom(me, answer.text);
          if (ours) remember(me, ours[5]); else me.mixed = true;
        }
        if (r.step) { me.ready = false; } else { me.ready = true; me.why = r.why; }
        if (answer) wrote(me, answer, step, off);
        var mine = !r.step && answer && !answer.typed && pickedFrom(me, answer.text); if (mine && Array.isArray(mine[5]) && root.CareerSounds) root.CareerSounds.play('oops'); // the same sound for our own answers
        if (r.step && answer && /^(unkind|unsafe)$/.test(step.answer) && tooMean(me)) step = Object.assign(takeOver(me, step), { gemini: true });
        me.solved = me.solved || Boolean(step.solved);
        me.paused = early || (me.made && !r.step) ? me.now : null; // without Gemini a new story stops here, and the child can go on later
        if (answer) me.played = '';
        enterStep(me, step);
        if (r.step && step.newThing && !me.art) drawThing(me, step.newThing);
      });
    }

    // Three times in a row unkind or dangerous to somebody: then Ms. Hannah looks after the children, and the story ends.
    // An honest mistake does not count, and a silly answer that has nothing to do with the story does not count either.
    function tooMean(me) {
      var last = me.log.filter(function (l) { return !/^(off|real|private|help|unsure)$/.test(l.kind || ''); }).slice(-3);
      return last.length === 3 && last.every(function (l) { return /^(unkind|unsafe)$/.test(l.kind); });
    }
    function takeOver(me, step) {
      var who = step.speaker !== 'teacher' ? step.speaker : sceneOf(me).cast[0], name = NAMES[who], good = me.log.some(function (l) { return l.kind === 'helps'; });
      return { finished: true, over: true, reply: step.speaker === 'teacher' ? '' : step.reply, speaker: step.speaker, mood: 'worried', people: step.people || {}, question: '', choices: [], answer: step.answer, fact: '', solved: false,
        help: 'I’ll help ' + name + ' now. A class needs a teacher who is kind.', good: good ? 'You did help in this story. So you know how to do it.' : '',
        missed: 'You were unkind three times in a row. ' + name + ' didn’t feel safe with you anymore.', next: 'Say sorry, and ask what is wrong. You can try again with a new story.', understood: 'not yet', skill: sceneOf(me).story.skill };
    }
    // The story stands still: the same question and the same choices again
    function sameQuestion(me, step) {
      ['question', 'choices', 'list', 'node', 'stands'].forEach(function (k) { step[k] = me.now[k]; });
      delete step.props; delete step.board; step.newThing = ''; step.solved = false;
      return step;
    }
    // Gemini did not answer, and the child typed something unkind. We know what that does, so the story can go on.
    function unkindStep(me, text) {
      if (/\b(don.?t|do not|not|never|without|stop|instead)\b/i.test(text)) return null;
      var cold = /\b(ignor\w*|walk away|do nothing|don.?t care|forget (about )?(him|her|them)|leave \w+ (alone|there|out))\b/i.test(text);
      var loud = /\b(scold\w*|yell\w*|shout\w*|scream\w*|be mean|punish\w*|blame\w*|laugh at|make fun|tell \w+ off)\b/i.test(text);
      if (!cold && !loud) return null;
      var cast = sceneOf(me).cast;
      function named_(t) { return cast.filter(function (id) { return new RegExp('\\b' + NAMES[id] + '\\b', 'i').test(t || ''); })[0]; }
      var who = named_(text) || named_(me.now.question) || (cast.indexOf(me.now.speaker) !== -1 ? me.now.speaker : cast[0]), people = {};
      people[who] = { mood: cold ? 'sad' : 'worried', arms: 'down' };
      return sameQuestion(me, {
        reply: cold ? 'Hello? I still need your help.' : 'Please don’t shout. I am really trying.', speaker: who, people: people, mood: 'worried', finished: false,
        label: cold ? 'Ignore ' + NAMES[who] : 'Scold ' + NAMES[who],
        words: cold ? ['You didn’t answer ' + NAMES[who] + ' at first. That felt lonely.', 'Next time, look up and say "I hear you". Then help. You can do that!'] : ['You used a loud, angry voice with ' + NAMES[who] + '. That made it harder to learn.', 'Next time, take one slow breath before you talk. You can do that!']
      });
    }

    // Gemini did not answer, so our own story goes on
    function readyStep(me, answer, early) {
      var story = sceneOf(me).story, hit = answer && pickedFrom(me, answer.text), step;
      if (hit) return moment(me, hit.slice(1));
      step = { speaker: 'teacher', reply: early || me.made ? 'Let’s look at what you did.' : 'Okay. Let’s see what comes next.', mood: 'smile', people: {}, choices: [], question: '' };
      if (me.made || early || me.seen[story.rest]) feedback(me, step); else askReady(me, step, story.rest);
      return step;
    }
    function pickedFrom(me, text) { return (me.now.list || []).filter(function (c) { return named(me, c[0]) === text; })[0]; }

    function picture(me, step) {
      if (step.props) me.props = step.props;
      var people = Object.assign({ teacher: { mood: step.mood } }, step.people), list = me.props.slice(0, me.art ? 2 : 3);
      if (me.art) list = list.concat([{ art: me.art }]);
      // nobody keeps cheering when the mood has changed
      Object.keys(people).forEach(function (who) { if (who !== 'teacher' && people[who].mood && !people[who].arms && /cheer|raise/.test(me.arms[who] || '')) people[who] = Object.assign({}, people[who], { arms: undefined }); if (people[who].mood) me.arms[who] = people[who].arms; });
      var plan = me.made ? T.checkPlan({ place: me.place, fresh: true, people: me.seats.people, props: list }, age) : T.checkPlan({ place: me.place, props: list }, age);
      scene.change({ people: people, things: Object.assign({}, step.things, step.board ? { board: { drawing: step.board } } : {}) }, plan);
    }

    // Only when the story needs a small thing that is not in the prop box
    function drawThing(me, name) {
      ask(T.artPrompt(name) + '\nIt must be safe and friendly for children.\nReturn only JSON in this form: {"svg":"<path .../><circle .../>"}. Inside the shapes use single quotes.').then(function (r) {
        var art = r.ok && r.data && typeof r.data.svg === 'string' ? T.checkArt(r.data.svg.replace(/'/g, '"')) : '';
        if (!art || !alive || game !== me || me.now.finished) return;
        me.art = art; picture(me, { mood: me.now.mood, people: {} });
      });
    }

    function answer(text, typed) {
      var me = game; if (!me || me.busy) return;
      var hit = !typed && pickedFrom(me, text);
      if (hit && hit[4] === 'act') {   // back to the activity, to change it
        hush(); quiet(); me.log.push({ question: me.now.question, open: me.now.open || '', choices: (me.now.choices || []).slice(), choice: text, typed: false, reply: '', speaker: 'teacher' });
        me.phase = 'act'; me.result = null; me.line = null; scene.act(sceneOf(me).plan.act); return;
      }
      hush(); quiet(); me.busy = typed ? 'Your own idea. Let’s try it.' : 'Let’s see what happens.'; me.problem = '';
      show(); root.scrollTo({ top: 0, behavior: 'instant' }); next(me, { text: text, typed: typed });
    }

    // The child can stop earlier and still hear how it went. After an answer that didn't help, they can put it right first. The same as in the other jobs
    function mayStop(me) {
      var l = me.log[me.log.length - 1], p = me.past[me.past.length - 1];
      return Boolean(l) && !/^(unkind|unsafe|mistake)$/.test(l.kind || '') && (Boolean(l.kind) || !p || p.length < 2);
    }
    function endNow() {
      var me = game; if (!me || me.busy || !me.log.length) return;
      hush(); quiet(); me.busy = 'Let me think about what you did.'; me.problem = '';
      show(); root.scrollTo({ top: 0, behavior: 'instant' }); next(me, null, true);
    }

    // The box for the child's own words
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

    // Read to me and End story sit at the bottom of the panel
    function tools(html) { return '<div class="story-tools">' + html + '</div>'; }

    // Draws the right-hand side from what we know now
    var mouse = '';
    function moved(e) { var now = e.clientX + ',' + e.clientY, side = $('.story-side'); if (mouse && now !== mouse && side) side.classList.add('can-hover'); mouse = now; }
    box.addEventListener('mousemove', moved);
    // The second click of a double click must not press the next button too
    function twice(e) { if (e.detail > 1 && e.target.closest('.story-side button')) { e.preventDefault(); e.stopPropagation(); } }
    box.addEventListener('click', twice, true);
    function show() {
      var me = game, side = $('.story-side'); if (!me || !side) return;
      side.classList.remove('can-hover');
      test(me);
      if (me.inside && me.phase !== 'act' && $('[data-back]')) return; // a close-up is open, and there is a way back
      if (me.stuck && !me.busy && (me.failed || me.phase === 'new')) { stuck(me, side); return; }
      if (me.phase === 'free') { if (!me.inside) freeRoom(me, side); return; }
      if (me.phase === 'act') { activity(me, side); return; }
      if (me.phase === 'show') { intro(me, side); return; }
      if (me.inside) return;                         // the child is in a close-up: show it afterwards
      if (me.busy) { side.innerHTML = owl(me.busy, 'thinking') + '<div class="story-dots" role="status" aria-label="Thinking"><i></i><i></i><i></i></div>'; return; }
      var s = me.now, reads = '<button type="button" class="button button-white button-small" data-read>' + icon('sound') + 'Read to me</button>';
      if (s.finished) { ending(me, side, reads); }
      else if (s.job) {
        side.innerHTML = (s.reply ? talk(s.speaker, s.reply, moodOf(me, s.speaker)) : '') + talk('teacher', ACTS[me.place][age][s.job].tell, 'smile') + '<button type="button" class="button button-yellow" data-job>' + safe(ACTS[me.place][age][s.job].title) + '</button>' +
          tools(reads + (mayStop(me) ? '<button type="button" class="button button-white button-small" data-end>End story</button>' : SKIP));
        $('[data-job]').onclick = function () { hush(); me.phase = 'act'; me.job = s.job; me.result = null; me.line = null; root.scrollTo({ top: 0, behavior: 'instant' }); scene.act('task', ACTS[me.place][age][s.job].task); show(); };
        if ($('[data-end]')) $('[data-end]').onclick = endNow;
      }
      else {
        var bar = tools(reads + (mayStop(me) ? '<button type="button" class="button button-small ' + (me.solved ? 'button-yellow' : 'button-white') + '" data-end>' + (me.solved ? 'Finish' : 'End story') + '</button>' : SKIP));
        side.innerHTML = (s.reply ? talk(s.speaker, s.reply, moodOf(me, s.speaker)) : '') + '<h1>' + safe(s.question) + '</h1>' +
          '<div class="story-choices">' + s.choices.map(function (c, i) { return '<button type="button" class="story-choice" data-choice="' + i + '">' + safe(c) + '</button>'; }).join('') + '</div>' +
          ideaForm(me) + bar;
        box.querySelectorAll('[data-choice]').forEach(function (b) { b.onclick = function () { answer(s.choices[+b.getAttribute('data-choice')], false); }; });
        if ($('[data-end]')) $('[data-end]').onclick = endNow;
        if (s.question.length > 68 && $('.story-side > .story-owl')) $('.story-side > .story-owl').classList.add('is-wordy');
        ideaWorks(me, function (text) { answer(text, true); });
      }
      $('[data-read]').onclick = function () { read(s); };
      if (!root.speechSynthesis) $('[data-read]').remove();
    }

    var READ = '<button type="button" class="button button-white button-small" data-read>' + icon('sound') + 'Read to me</button>';
    // Before the story: the owl shows the problem, one part at a time
    function intro(me, side) {
      var plan = sceneOf(me).plan, at = me.shown || 0, next_ = at || me.made, step = plan.steps[at], last = at === plan.steps.length - 1;
      function go(n) {
        hush(); me.shown = n; root.scrollTo({ top: 0, behavior: 'instant' });
        if (n < plan.steps.length) { show(); return; }
        me.phase = 'act'; me.result = null; me.line = null; scene.act(plan.act, me.made && me.made.task);
      }
      side.innerHTML = talk('teacher', step[0], 'thinking') + (next_ ? '<button type="button" class="button button-yellow" data-next>' + (last ? 'I get it' : 'Next') + '</button>' : '') +
        tools((root.speechSynthesis ? READ : '') + (at ? '<button type="button" class="button button-white button-small" data-before>Back</button>' : '') + SKIP);
      if (next_) $('[data-next]').onclick = function () { go(at + 1); };
      if (at) { $('[data-before]').onclick = function () { go(at - 1); }; }
      if (me.lit !== at) { me.lit = at; scene.explain({ view: step[2], light: step[1] || [plan.tap], zoom: plan.zoom, demo: step[3] && JSON.parse(JSON.stringify(step[3])), tap: next_ ? '' : step[0] }, function () { go(1); }); }
      if ($('[data-read]')) $('[data-read]').onclick = function () { say([step[0]]); };
    }

    // THINGS TO DO, like in the Chef job: only when the steps have one fixed order. The parts fill up, and when everything is done, it is gone.
    var checks = { at: {}, name: '' };
    function todo(list) {
      if (!list || !list.order || list.every(function (s) { return s.done; })) return '';
      var now = Date.now(), name = list.map(function (s) { return s.text; }).join('|');
      if (checks.name !== name) checks = { at: {}, name: name };
      return '<div class="story-todo"><h2>Things to do</h2><ol class="story-steps story-capsule">' + list.map(function (s, i) {
        if (!s.done) delete checks.at[i]; else if (!checks.at[i]) checks.at[i] = now;
        var age = s.done ? now - checks.at[i] : 0;
        return '<li class="' + (s.done ? 'is-done' : s.part ? 'is-half' : '') + (s.done && age < 700 ? ' is-new" style="--t:-' + age + 'ms' : '') + '">' + safe(s.text) + (s.done ? '<span class="sr-only"> (done)</span>' : '') + '</li>';
      }).join('') + '</ol></div>';
    }
    // The activity: the picture is live. The first bubble says what the job is
    function activity(me, side) {
      var line = me.line || ['teacher', '', 'smile'], job = me.job ? ACTS[me.place][age][me.job].job : sceneOf(me).job, first = !me.line || me.first, own = first && line[0] === 'teacher', other = first && !own;
      side.innerHTML = (other ? talk('teacher', job, 'smile') : '') + (own ? talk('teacher', job, line[2]).replace('</p></div></div>', '</p>' + (line[1] ? '<p>' + safe(line[1]) + '</p>' : '') + '</div></div>') : talk(line[0], line[1], line[2])) + todo(me.steps) + '<button type="button" class="button button-yellow" data-done="' + (me.result ? me.result.sad ? 'sad' : safe(me.result.key) : '') + '"' + (me.result ? '' : ' aria-disabled="true"') + '>I’m done</button>' +
        tools((root.speechSynthesis ? READ : '') + (me.waits ? '<button type="button" class="button button-white button-small" data-leave>Back to the room</button>' : (me.job ? '' : '<button type="button" class="button button-white button-small" data-again>Show me again</button>') + SKIP));
      if ($('[data-leave]')) $('[data-leave]').onclick = function () { endTry(me); };
      $('[data-done]').onclick = function () { if (!me.result) { hush(); me.line = ['teacher', 'You’re not done yet.', 'thinking']; me.first = true; show(); } else if (me.waits) endTry(me); else if (me.job) endJob(me); else begin(me); }; // too early: the job once more
      if ($('[data-again]')) $('[data-again]').onclick = function () { hush(); me.phase = 'show'; me.shown = 0; me.lit = -1; root.scrollTo({ top: 0, behavior: 'instant' }); show(); };
      if ($('[data-read]')) $('[data-read]').onclick = function () { say((first ? [job] : []).concat(line[1] || [], [].map.call(side.querySelectorAll('.story-todo li'), function (x) { return x.textContent; }))); };
    }

    // The two mini skills on the last page. A child who was only unkind did not practice them.
    function minis(me) {
      var real = me.log.filter(function (l) { return !l.off; });
      if (real.length && real.every(function (l) { return l.kind === 'unkind'; })) return '';
      return '<div class="story-minis"><b>You also practiced</b>' + MINI[me.place][age].map(function (m) { return '<span>' + safe(m[0]) + '</span>'; }).join('') + '</div>';
    }
    // An arrow next to the dots: it pulls the next card in, or the one before
    function arrow(way, off, data) { return '<button type="button" class="story-arrow ' + (way > 0 ? 'is-next' : 'is-back') + '" ' + data + ' aria-label="' + (way > 0 ? 'Next' : 'Back') + '"' + (off ? ' disabled' : '') + '><svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + (way > 0 ? 'M9 5L16 12L9 19' : 'M15 5L8 12L15 19') + '"/></svg></button>'; }
    function pull(side) { // with a finger: to the left for the next card, to the right for the one before
      var from = null;
      side.ontouchstart = function (e) { from = e.touches.length === 1 ? e.touches[0] : null; };
      side.ontouchend = function (e) { var to = e.changedTouches[0], x = from ? to.clientX - from.clientX : 0, y = from ? to.clientY - from.clientY : 0, b; from = null; if (Math.abs(x) < 50 || Math.abs(x) < 1.5 * Math.abs(y)) return; b = side.querySelector('.story-cards ' + (x < 0 ? '.is-next' : '.is-back')); if (b && !b.disabled) b.click(); };
    }
    // The ending: one short thing at a time
    function ending(me, side, reads) {
      var s = me.now, pages = [];
      if (s.reply && !me.paused) pages.push([NAMES[s.speaker] || '', [s.reply], s.mood, s.speaker]);
      if (s.help) pages.push(['', [s.help], 'smile', 'teacher']);
      // Then three cards: what went well, every mistake in a short sentence, and what to try next time. A story by Gemini has one mistake at most
      if (s.good) pages.push(['What went well', [s.good], 'happy']);
      if (s.missed) pages.push(['What was tricky', s.hard && s.hard.length ? s.hard : [s.missed], 'thinking']);
      pages.push(['Try this next time', s.tips && s.tips.length ? s.tips : [s.next], 'proud']);
      me.page = Math.min(me.page, pages.length - 1);
      var at = pages[me.page], end = me.page === pages.length - 1, card = !at[3]; // a card has arrows, and somebody who talks has a Next button
      side.innerHTML = (at[3] ? talk(at[3], at[1].join(' '), at[3] === 'teacher' ? at[2] : moodOf(me, at[3])) : '<div class="story-page' + (at[1].join('').length > 80 ? ' is-long' : '') + (me.slide ? ' is-from-' + me.slide : '') + '">' + whole(at[2]) + (at[0] ? '<h1>' + at[0] + '</h1>' : '') + at[1].map(function (t) { return '<p>' + safe(t) + '</p>'; }).join('') +
        (end ? '<p class="story-skill">' + safe(s.skill) + (s.understood ? ': ' + LEVELS[s.understood] : '') + '</p>' + (s.over ? '' : minis(me)) : '') + '</div>') +
        (card ? '<div class="story-cards">' + (me.page ? arrow(-1, false, 'data-turn="-1"') : '') : '') + '<div class="story-pages" aria-label="Page ' + (me.page + 1) + ' of ' + pages.length + '" role="img">' + pages.map(function (x, i) { return '<i' + (i === me.page ? ' class="on"' : '') + '></i>'; }).join('') + '</div>' + (card ? arrow(1, end, 'data-turn="1"') + '</div>' : '') +
        (me.problem ? '<p class="story-problem" role="alert">' + safe(me.problem) + '</p>' : '') +
        (card && !end ? '' : '<div class="story-end">' + (end ?
          '<button type="button" class="button button-yellow" data-save' + (me.saved ? ' disabled' : '') + '>' + (me.saved === 'busy' ? 'Saving' : me.saved ? 'Saved' : 'Save my story') + '</button>' +
          (me.paused && !me.saved ? '<button type="button" class="button button-white" data-on>Keep playing</button>' : '<button type="button" class="button button-white" data-again>' + (me.made ? 'Another new story' : 'Play again') + '</button>') :
          '<button type="button" class="button button-yellow" data-turn="1">Next</button>' + (me.page ? '<button type="button" class="button button-white" data-turn="-1">Back</button>' : '')) + '</div>') + tools(reads + (end ? SKIP.replace('Skip story', 'Look around') : ''));
      me.slide = ''; pull(side);
      me.say = [at[0]].concat(at[1]);
      box.querySelectorAll('[data-turn]').forEach(function (b) { b.onclick = function () { hush(); var way = +b.getAttribute('data-turn'); me.page += way; me.slide = way > 0 ? 'right' : 'left'; show(); var to = $('[data-turn="1"]:not([disabled])') || $('[data-save]'); if (to) to.focus({ preventScroll: true }); }; });

      if ($('[data-again]')) $('[data-again]').onclick = function () { if (me.made) create(nextRoom(me.place)); else room(me.place, true); };
      if ($('[data-on]')) $('[data-on]').onclick = function () { hush(); me.now = me.paused; me.paused = null; me.problem = ''; show(); };
      if ($('[data-save]')) $('[data-save]').onclick = function () { save(me); };
    }

    function icon(name) {
      return '<svg class="story-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">' +
        (name === 'mic' ? '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>' : '<path d="M4 10v4h4l5 4V6L8 10ZM17 9a4 4 0 0 1 0 6"/>') + '</svg>';
    }

    // Reads the page out loud, and the child's own idea if there is one in the box
    function read(s) {
      if (!root.speechSynthesis) return;
      var typed = $('.story-idea input'), mine = typed && typed.value.trim();
      hush();
      var first = s.finished ? game.say[1] === s.reply && s.speaker !== 'teacher' ? s.reply : '' : s.speaker !== 'teacher' ? s.reply : '';
      (s.finished ? game.say : [s.reply, s.question].concat(s.choices, mine ? ['Your idea: ' + mine] : [])).filter(Boolean).forEach(function (t) { var u = new root.SpeechSynthesisUtterance(t); u.lang = 'en-US'; u.rate = age === '6-8' ? 0.9 : 1; if (t === first) u.pitch = 1.35; root.speechSynthesis.speak(u); });
    }

    function say(list) { hush(); list.forEach(function (t) { var u = new root.SpeechSynthesisUtterance(t); u.lang = 'en-US'; u.rate = age === '6-8' ? 0.9 : 1; root.speechSynthesis.speak(u); }); }

    // The child says an idea. The browser turns it into words in the box, so the child can check them first.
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

    // A typed idea is saved only as "My own idea", never the words
    function save(me) {
      if (me.saved) return;
      me.saved = 'busy'; me.problem = ''; show();
      var title = me.made ? 'New story: ' + me.made.title : sceneOf(me).title || T.places.filter(function (p) { return p.id === me.place; })[0].title;
      Promise.resolve(o.save({ title: title, choices: me.log.map(function (l, i) { return { sceneNumber: i + 1, question: l.question, choiceTitle: l.typed ? 'My own idea' : l.choice }; }), outcome: me.now.skill + '. ' + (me.now.understood ? LEVELS[me.now.understood] + '. ' : '') + me.now.good + ' Next time: ' + me.now.next }))
        .catch(function () { return { ok: false }; })
        .then(function (r) {
          me.saved = r && r.ok ? 'yes' : ''; me.problem = r && r.ok ? '' : (r && r.error) || 'I couldn’t save it. Please try again.';
          if (alive && game === me) show();
        });
    }

    // Only on the page with ?check=1: shows where each step came from
    // For testing: two new stories play by themselves with the real Gemini. One player is kind, one is difficult.
    // It uses the same prompts and checks as the game. Nothing is shown or saved.
    var PLAYERS = [
      ['A kind player', ['ask @ what happened', 0, 1, 'thank @ for telling me', 0, 2]],
      ['A difficult player', ['ignore everyone', 'scold @', 'eat a sandwich', 0, 'say sorry to @', 1]]
    ];
    function playItself(tell) {
      var report = [], rooms = mix(Object.keys(KINDS));
      function story(n) {
        if (n === PLAYERS.length) return Promise.resolve();
        var place = rooms[n], plot = newPlot(place, age), me = { place: place, age: age, told: newTitles, moods: {}, props: [], offered: [], log: [], solved: false, played: '', did: '' };
        while (!plot.kind) plot = newPlot(place, age);
        tell('Story ' + (n + 1) + ' of ' + PLAYERS.length + ': Gemini writes the start.');
        return ask(startPrompt(me, plot), '').then(function (r) {
          var own = !(r.ok && checkStart(r.data, me, plot));
          me.made = own ? ownStart(me, plot) : checkStart(r.data, me, plot); remembered(plot.kind);
          me.twist = me.made.secret; me.moods = Object.assign({}, me.made.moods); me.props = me.made.props;
          me.now = { question: me.made.job, reply: '', speaker: 'teacher', people: {}, choices: [], mood: 'thinking' };
          var first = plot.task.type === 'order' ? 'Chose this order: ' + me.made.cast.map(function (id) { return NAMES[id]; }).join(', ') + '.' : plot.task.type === 'share' ? 'Gave everybody the same number of ' + plot.task.item + 's.' : 'Chose the first two things: ' + (me.made.task.items || plot.task.items).slice(0, 2).join(' and ') + '.';
          var moves = [first].concat(PLAYERS[n][1]), again = 0, why = '';
          function step(k) {
            var last = k === moves.length;
            tell('Story ' + (n + 1) + ' of ' + PLAYERS.length + ': ' + (last ? 'the ending.' : 'step ' + (k + 1) + ' of ' + moves.length + '.'));
            var who = NAMES[me.made.cast.indexOf(me.now.speaker) !== -1 ? me.now.speaker : me.made.cast[0]], move = moves[k];
            var a = last ? null : typeof move === 'number' ? { text: me.now.choices[move % me.now.choices.length], typed: false } : { text: move.replace('@', who), typed: k > 0 };
            return getStep(me, a, last).then(function (x) {
              if (!x.step) { why = x.why; return; }
              var off = Boolean(x.step.still);
              if (off) sameQuestion(me, x.step); else if (!last && me.log.some(function (l) { return sameWords(l.question, x.step.question); })) again++;
              if (a) wrote(me, a, x.step, off);
              me.offered = me.offered.concat(x.step.choices || []); me.solved = me.solved || Boolean(x.step.solved);
              Object.keys(x.step.people).forEach(function (id) { if (x.step.people[id].mood) me.moods[id] = x.step.people[id].mood; });
              if (x.step.props) me.props = x.step.props;
              me.now = x.step;
              return last ? null : step(k + 1);
            });
          }
          return step(0).then(function () {
            me.test = { gemini: !why, why: why };
            report.push('=== ' + PLAYERS[n][0].toUpperCase() + (own ? ' (our own start, because Gemini gave none we could use)' : '') + '\nSame question again: ' + again + ' times\n' + summary(me));
            return why ? null : story(n + 1); // no answer: do not go on asking
          });
        });
      }
      return story(0).then(function () { return report.join('\n\n'); });
    }

    // For testing: the whole story in a few lines, to copy and send
    function summary(me) {
      var room = sceneOf(me), s = me.now, out = ['KIDVENTURE STORY', 'Room: ' + me.place + ', ages ' + me.age + (me.made ? ', new story: ' + me.made.title : ', ready story'), 'Problem: ' + room.main, 'Told at the start: ' + room.told, 'Secret: ' + (me.twist || '')];
      if (me.made) out.push('What is really true: ' + me.made.facts);
      if (me.did) out.push('The child did this first: ' + me.did);
      me.log.forEach(function (l, i) {
        out.push('', (i + 1) + '. ' + (l.question || ''));
        if (l.open) out.push('   Still open: ' + l.open);
        if (l.choices && l.choices.length) out.push('   Options: ' + l.choices.join(' / '));
        out.push('   ' + (l.typed ? 'TYPED: ' : 'PICKED: ') + l.choice + (l.kind ? '  [' + l.kind + ']' : ''));
        if (l.reply) out.push('   ' + (NAMES[l.speaker] || 'Ms. Hannah') + (l.face ? ' (' + l.face + ')' : '') + ': ' + l.reply);
        if (l.does) out.push('   Does: ' + l.does);
        if (l.wants) out.push('   Why: ' + l.wants);
        if (l.fact) out.push('   New: ' + l.fact);
      });
      if (s && s.finished) out.push('', 'ENDING', s.reply ? (NAMES[s.speaker] || 'Ms. Hannah') + ': ' + s.reply : '', 'Went well: ' + s.good, 'Tricky: ' + (s.missed || '(nothing)'), 'Next time: ' + s.next);
      else if (s) out.push('', 'NOW: ' + s.question, '   Still open: ' + (s.open || ''), '   Choices: ' + (s.choices || []).join(' / '));
      if (me.test && !me.test.gemini) out.push('', 'Gemini did not answer: ' + (me.test.why || 'unknown'));
      return out.join('\n');
    }

    function copies(words) {
      $('[data-copy]').onclick = function () {
        var b = this, done = function () { b.textContent = 'Copied'; }, byHand = function () { root.getSelection().selectAllChildren($('[data-summary]')); b.textContent = document.execCommand('copy') ? 'Copied' : 'Press Ctrl+C'; };
        if (root.navigator.clipboard && root.navigator.clipboard.writeText) root.navigator.clipboard.writeText(words).then(done, byHand); else byHand();
      };
    }

    function test(me) {
      var spot = $('.story-test'), t = me.test; if (!spot) return;
      var open = spot.querySelector('details[open]');
      spot.innerHTML = '<b>Test view.</b> Children do not see this. ' + (me.busy ? 'Asking Gemini.' : !t ? '' : t.gemini ? 'This step was written by Gemini in ' + (t.time / 1000).toFixed(1) + ' seconds.' : 'Gemini did not answer. Reason: ' + safe(t.why || 'unknown') + (me.ready ? ' The ready-made story is showing.' : '')) +
        '<br>Secret reason in this story: ' + safe(me.twist) + (t ? '<details' + (open ? ' open' : '') + '><summary>What Gemini was told, and what it sent back</summary><pre>' + safe(t.prompt) + '</pre><pre>' + safe(t.raw ? JSON.stringify(t.raw, null, 2) : 'Nothing usable') + '</pre></details>' : '');
      if (!me.log.length || me.busy) return;
      var words = summary(me);
      spot.insertAdjacentHTML('afterbegin', '<button type="button" class="button button-white button-small" data-copy>Copy the story</button><pre data-summary>' + safe(words) + '</pre>');
      copies(words);
    }

    running = { end: function () { alive = false; hush(); quiet(); if (game && game.waits) game.waits.scene.stop(); if (scene) scene.stop(); scene = null; game = null; } };
    door();
  }

  root.TeacherStory = { rest: BASE.restPrompt, told: BASE.told, whole: BASE.checkWhole, start: start, stop: stop, makePrompt: makePrompt, checkStep: checkStep, faceFor: faceFor, sameWords: sameWords, hurts: hurts, isPrivate: isPrivate, dull: dull, kinds: KINDS, newPlot: newPlot, ownStart: ownStart, startPrompt: startPrompt, checkStart: checkStart, rooms: ROOMS, stories: STORIES, show: SHOW, jobs: START };
})(typeof window !== 'undefined' ? window : this);
