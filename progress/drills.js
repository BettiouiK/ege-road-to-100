// Targeted practice for weak exam tasks and repeated mistakes. An item is learned after correct answers on two different days.
const TENSE=[
"Listen! Someone [is singing|'s singing] in the next room. (SING)","Water [boils] at 100 degrees Celsius. (BOIL)","I [do not understand|don't understand] what you mean. (NOT UNDERSTAND)",
"She usually walks to school, but this week she [is taking|'s taking] the bus. (TAKE)","This soup [tastes] wonderful. What is in it? (TASTE)","Why [are you looking] at me like that? (YOU / LOOK)",
"My brother [works] for a bank; he has been there for years. (WORK)","Be quiet, the baby [is sleeping|'s sleeping]. (SLEEP)","I [think] you are right about the film. (THINK)",
"He [is thinking|'s thinking] of changing schools next year. (THINK)","We [have known|'ve known] each other since primary school. (KNOW)","How long [have you been waiting|have you waited] for the bus? (YOU / WAIT)",
"I [have written|'ve written] three emails this morning. (WRITE)","Your eyes are red. [Have you been crying]? (YOU / CRY)","She [has been learning|'s been learning|has been studying] Chinese for two years and still enjoys it. (LEARN)",
"Look, I [have painted|'ve painted] the whole fence! Now we can rest. (PAINT)","The ground is wet because it [has been raining|'s been raining] all night. (RAIN)","He [has broken|'s broken] his arm, so he cannot play on Saturday. (BREAK)",
"I [have been reading|'ve been reading] this book for a week, and I am only on page fifty. (READ)","How many countries [have you visited] so far? (YOU / VISIT)","They [moved] to Kazan in 2019. (MOVE)",
"[Did you see] the match last night? (YOU / SEE)","I [have never tried|'ve never tried|have not tried] skiing, but I would love to. (NEVER / TRY)","When I [arrived], everyone was already eating. (ARRIVE)",
"While I [was walking] home, I met my old teacher. (WALK)","She [was having|was taking] a shower when the phone rang. (HAVE)","By the time the police came, the thief [had escaped]. (ESCAPE)",
"I did not go to the cinema because I [had already seen|had seen] the film. (ALREADY / SEE)","He was out of breath because he [had been running]. (RUN)","They [had been driving|had driven] for six hours before they stopped. (DRIVE)",
"As soon as she [finished|had finished] her homework, she went out. (FINISH)","This time yesterday we [were flying] over the Alps. (FLY)","At eight o'clock tomorrow I [will be taking|'ll be taking] my exam. (TAKE)",
"By June he [will have finished|'ll have finished] school. (FINISH)","I will call you when I [get] home. (GET)","If it [rains] tomorrow, we will stay in. (RAIN)",
"The train [leaves] at 6.15; it says so on the timetable. (LEAVE)","Wait a moment, I [will help|'ll help] you with that bag. (HELP)","She said she [had lost|lost] her keys the day before. (LOSE)",
"It is the first time I [have eaten|'ve eaten] sushi. (EAT)"];
const USED=[
"I [used to play] the piano, but I gave it up. (USE / PLAY)","Did you [use to] live in a village? (USE)","She did not [use to like|use to enjoy] vegetables. (USE / LIKE)",
"He is used to [getting] up early, so it is no problem. (GET)","I am not used to [driving] on the left. (DRIVE)","We soon got used to [living] without a car. (LIVE)",
"There [used to be] a cinema on this corner. (USE / BE)","When I was small, my grandad [would read|used to read] to me every evening. (READ)","She [used to have|used to own] long hair when she was a student. (USE / HAVE)",
"You will get used to [wearing] glasses. (WEAR)","They are used to [working] at night. (WORK)","I [used to believe] in ghosts. (USE / BELIEVE)",
"Did he [use to] smoke? (USE)","It took me a month to get used to [sharing] a room. (SHARE)","My dad [used to be] a sailor before I was born. (USE / BE)",
"I can't get used to [eating] dinner so late. (EAT)","Every summer we [would swim|used to swim] in the river until dark. (SWIM)","Are you used to [speaking] in public? (SPEAK)",
"This building [used to be] a school. (USE / BE)","He didn't [use to] worry about money. (USE)","She is slowly getting used to [using] the new program. (USE)",
"I [used to know] his address, but I have forgotten it. (USE / KNOW)","People here are used to [seeing] tourists. (SEE)","We [used to go] skating every Sunday. (USE / GO)",
"Where did you [use to] spend your holidays? (USE)","I was not used to such [noise|noises] and could not sleep. (NOISE)","Grandma [used to keep|would keep] chickens in her garden. (KEEP)",
"After a year abroad, he got used to [cooking] for himself. (COOK)","She [did not use to|didn't use to|never used to] be so shy. (NOT USE)","I'm used to [walking] long distances. (WALK)"];
const WORDS=[
"Your help was really {invaluable*/valueless/unvalued}; we could not have done it without you.","The early train is full of {commuters*/commutes/community}.","Can I be of any {help*/service of/use to} to you?"];
// Headings for the listening clips, in the order of LISTEN. The first option is the right one.
const HEAD_LS=[
["A trip that went well despite problems","Why trains are better than coaches","A boring day at a museum","Saving money at a café"],
["Slow progress in a new hobby","A visit to the doctor","A shop that sells hats","Too much homework on screens"],
["Good and bad sides of a new home","A holiday by the river","How to get fit on stairs","An argument about a brother's room"],
["Changing my mind about a rule, partly","Why phones should be banned everywhere","A new school bus","The best books for lunch breaks"],
["Hard but rewarding work","Playing with puppies all day","How to choose a pet","Why I stopped volunteering"],
["A change of dates for a visit","Looking for a cheap hotel","Exams in June","A famous market for tourists"],
["How one small change helped","Running as a career","Why coaches are often silly","A new kitchen at home"],
["A night that was worth it in the end","The worst band ever","How to save pocket money","A friend who sang well"],
["What I really learnt abroad","A wonderful textbook","The weather forecast for July","Free mornings at school"],
["A job with its difficulties","How to earn a lot of money","Failing at school","A dark winter holiday"],
["Learning from other people's comments","An expensive camera","Eight famous photographers","Why online courses are frightening"],
["Helping each other next door","Growing vegetables for sale","A grandson's visit","Buying a new computer"],
["A different role that I enjoyed","Winning the relay","A windy day spoils the games","A serious injury"],
["A family rule that teaches a skill","The best pizza in town","Why pasta is difficult to buy","My sister the chef"],
["A library that has changed for the better","Why libraries are closing","The best time to do homework","A shop that sells tools"],
["Bad weather, good day","A perfect picnic in the sun","A forecast you can trust","Cleaning a friend's garage"],
["Keeping notes to reach a goal","The best headphones to buy","Why snacks are cheap","A shocking price rise"],
["Staying with something I did not plan","Losing a friend","How to become a detective","Why acting is easy"],
["A faster way to school, for part of the year","Dangerous traffic in winter","A bus that is always late","My mother learns to ride"],
["Discovering that I was wrong","A career in acting","A difficult teacher","Borrowing money in the afternoon"],
["A way of coping with worry","The hardest test in history","Healthy food before exams","My sister's school plan"],
["Organising a party and its challenges","Buying expensive speakers","A concert at a music school","Saving money for a holiday"]];
// One detail question for each listening clip. The first option is the right one.
const MC_LS=[
["How did the class get to the museum?",["By coach, after a change of plan","By train, as planned","By train, although it was late"]],
["What does the speaker say about the classes now?",["None has been missed","They have moved to Saturdays","They are less enjoyable"]],
["What is the speaker's view of the broken lift?",["It is a real nuisance","It is good exercise","It is rare and unimportant"]],
["What does the speaker still believe?",["Older pupils should be allowed phones","The rule is completely right","Nobody talks at lunch"]],
["What did the speaker get wrong beforehand?",["What the work would involve","How often to come","Where old dogs live"]],
["Why will the family not pay for a hotel?",["A relative lives in the city","The trip is too short","August is a cheap month"]],
["What was the speaker's first reaction to the advice?",["It seemed foolish","It seemed obvious","It seemed too difficult"]],
["What made the speaker forget the problems?",["Hearing a very familiar song","Leaving with a friend","Moving to a better place"]],
["Why might the speaker avoid July next time?",["Because of the heat","Because of the lessons","Because of the host family"]],
["When would the speaker have to give up the job?",["If school results get worse","When January comes","If the pay stays low"]],
["How did the speaker feel about comments at first?",["Afraid","Pleased","Bored"]],
["What did the neighbour ask for?",["Help with seeing a relative online","Help with his tomatoes","A new computer"]],
["Why did the speaker not run?",["Because of an injury the previous day","Because of the wind","Because someone had to keep score"]],
["What happens when it is the sister's turn?",["She does not really cook","She makes pasta","She asks her father for help"]],
["What would the speaker change?",["The hours","The games","The homework room"]],
["How did the friends react to the rain?",["They had a good time indoors","They stayed outside anyway","They went home early"]],
["What surprised the speaker?",["How much was spent on small food items","How expensive the headphones were","How long saving took"]],
["Why did the speaker first join?",["To keep a friend company","To play a detective","To stop feeling nervous"]],
["What does the speaker expect to do in the cold season?",["Travel by bus again","Cycle as usual","Ask for a lift"]],
["What is the speaker's attitude to difficult poems now?",["It is fine not to understand everything","They should be explained first","They are still boring"]],
["What did writing the fear down show?",["It was less serious than it felt","It was bigger than expected","A plan was useless"]],
["What is the speaker's one rule?",["Others must not touch the sound equipment","Everyone may choose a song","The hall must be left clean"]]];
// Headings for the reading texts, in the order of READ.
const HEAD_RD=[
["Why teenagers sleep late, and one answer","Lazy pupils in our schools","How to pay attention at night","Schools abroad and their exams"],
["City life can suit bees, up to a point","How to make honey in a hotel","Farmland is the best home for bees","A danger to office workers"],
["Seeing less and enjoying it more","The cheapest way to travel","Learning a language quickly","Shopping at local markets"],
["Writing by hand may help thinking","Why typing lessons are needed","A study that was completely wrong","How to type every word"],
["Fixing things and sharing skills","A café with cheap food","How to earn money from old jeans","Where to buy new lamps"],
["Attitudes to left-handed people have changed","Why scissors are dangerous","Sports for right-handers","A difficult school subject"],
["From workers' food to a tourist sight","The weather ruins every market","A tiring day at a factory","How tourists cook"],
["Breaking the screen habit is not easy","One weekend cures everything","Why we sleep too much","Psychologists who dislike phones"],
["More than a place to grow food","How to sell vegetables","Empty houses in big cities","Waiting for the bus"],
["A new audience after dark","Why museums are closing","Music lessons for adults","Exhibits that make noise"],
["A habit with some benefits and limits","A sure way never to be ill","How to lose a job","Doctors who take showers"],
["From need to choice","Why charity shops are closing","Clothes nobody wants","How students find jobs"],
["Birds adapt their songs to noise","Why birds leave the city","The sound of traffic jams","Country birds are quiet"],
["An old pastime is popular again","The end of board games","The best computer games","How to open a café"],
["A useful resource, amount unknown","The first city on the Moon","Sunlight at the south pole","Fuel prices in space"],
["Friendship across ages by post","Why letters arrive late","A club for elderly writers only","Meeting online"],
["Benefits of planted roofs, and the difficulties","Old houses are the best","How to water a garden","Cheap heating in winter"],
["Why smells bring back the past","How to take better photographs","Childhood food","Parts of the body that feel pain"],
["Good intentions need checking","A well-paid job abroad","How to build a school","Animals that travel"],
["Meetings that move","The death of office work","Large teams outdoors","Studying documents faster"],
["A young person solves a real problem","A teacher's new company","How to hold a tea party","Grandparents at school"],
["A better way to prepare for tests","How to stay awake all night","Why tests should be banned","Forgetting is impossible"]];
const DRILLS={
 tense:{title:'Choosing between tenses',tip:'Ask: is it a state or an action, a result or a process, which moment does it come before?',kind:'gap',type:'vf',goal:40},
 used:{title:'Used to, be used to, would',tip:'Past habit: used to do (did … use to). Accustomed now: be used to doing.',kind:'gap',type:'vf',goal:30},
 wc:{title:'Picking the word that fits',tip:'Check the words around the gap, not only the translation: preposition, noun or verb.',kind:'gap',type:'wc',goal:40},
 ls1:{title:'Listening 1 · main idea',tip:'Say the speaker’s point in your own words first. A repeated word is not proof.',kind:'ls',type:'ls',goal:22},
 ls39:{title:'Listening 3–9 · full understanding',tip:'Before listening, mark how the options differ. Find the phrase that proves one and rules out the others.',kind:'mc',type:'ls',goal:22},
 rd10:{title:'Reading 10 · headings',tip:'Read the whole text, sum it up in one sentence, then choose.',kind:'rd',type:'rd',goal:22}
};
// Which drill answers which line of the analysis on the progress page.
const drillFor=name=>/listening\s*1\b/i.test(name)?'ls1':/listening\s*3/i.test(name)?'ls39':/reading\s*10|heading/i.test(name)?'rd10':/used to/i.test(name)?'used':/tense/i.test(name)?'tense':/word|vocab/i.test(name)?'wc':null;
function drillItems(key){
  const k=DRILLS[key].kind;
  if(k==='ls')return HEAD_LS.map((o,i)=>({id:i,clip:i,opts:o}));
  if(k==='mc')return MC_LS.map(([q,o],i)=>({id:i,clip:i,q,opts:o}));
  if(k==='rd')return HEAD_RD.map((o,i)=>({id:i,text:READ[i].s,opts:o}));
  const src=key==='tense'?TENSE:key==='used'?USED:WORDS.concat(DAILY.filter(q=>q[0]==='Word choice').map(q=>q[1]));
  return src.map(s=>({id:hash(s),s}));
}
const drillLearned=(state,key)=>Math.min(DRILLS[key].goal,Object.values(state?.drill?.[key]||{}).filter(m=>m[0]>=2).length);
