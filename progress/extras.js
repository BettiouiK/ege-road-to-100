// Weekly listening and reading. Each item: title, text, statements with T, F or N (not stated).
const LISTEN=[
{
"t": "School trip",
"s": "Our class went to the science museum last Friday. We had planned to travel by train, but the line was closed for repairs, so the school hired a coach. The planetarium was full, which was a pity, yet the robot show made up for it. I'd happily go again, although next time I'd take more money for the café.",
"q": [
[
"The class travelled by train.",
"F"
],
[
"The speaker enjoyed the robot show.",
"T"
],
[
"The museum café is cheaper than the school canteen.",
"N"
]
]
},
{
"t": "New hobby",
"s": "I took up pottery in September because my doctor said I spent too much time staring at screens. At first everything I made looked like a squashed hat. Now I can manage a decent bowl. The classes are on Saturdays, and I haven't missed one yet.",
"q": [
[
"A doctor's advice led the speaker to pottery.",
"T"
],
[
"The speaker's first pots were very good.",
"F"
],
[
"The classes cost more than the speaker expected.",
"N"
]
]
},
{
"t": "Moving flat",
"s": "We moved to the ninth floor in spring. The view over the river is wonderful, and my brother finally has his own room. The only problem is the lift: it has broken down three times already. My mother says the stairs are free exercise, but I don't agree.",
"q": [
[
"The flat overlooks a river.",
"T"
],
[
"The speaker shares a room with a brother now.",
"F"
],
[
"The family plans to move again.",
"N"
]
]
},
{
"t": "Phone rules",
"s": "At our school phones stay in lockers until three o'clock. When the rule appeared, I was furious. After a month I noticed that people actually talked at lunch, and I started to read on the bus home too. I still think sixth formers should be allowed to use them, though.",
"q": [
[
"The speaker liked the rule from the beginning.",
"F"
],
[
"Lunch became more sociable.",
"T"
],
[
"Teachers also leave their phones in lockers.",
"N"
]
]
},
{
"t": "Volunteering",
"s": "Every other Sunday I help at an animal shelter. I expected to spend the day playing with puppies, but mostly I wash bowls and clean floors. It's hard work. Still, when an old dog that nobody wanted finds a home, it feels worth it.",
"q": [
[
"The speaker goes to the shelter every Sunday.",
"F"
],
[
"Much of the work is cleaning.",
"T"
],
[
"The speaker has adopted a dog from the shelter.",
"N"
]
]
},
{
"t": "Travel plans",
"s": "I wanted to go to Kazan in June, but my exams finish late, so we've booked August instead. It'll be hotter, which I don't mind. My aunt lives there, so we won't pay for a hotel. She has promised to show us a market that tourists rarely find.",
"q": [
[
"The trip is planned for June.",
"F"
],
[
"The family will stay with a relative.",
"T"
],
[
"The speaker has visited Kazan before.",
"N"
]
]
},
{
"t": "Healthy habits",
"s": "I used to go to bed at two and wake up exhausted. My coach suggested leaving the phone in the kitchen at night. It sounded silly, but I tried it. I now fall asleep before midnight, and my running times have improved.",
"q": [
[
"The speaker's coach gave the advice.",
"T"
],
[
"The speaker keeps the phone by the bed.",
"F"
],
[
"The speaker runs every morning.",
"N"
]
]
},
{
"t": "A concert",
"s": "The tickets cost me two months of pocket money. The band came on forty minutes late, and the sound in our corner was awful. Even so, when they played the first song I knew by heart, I forgot all about it. My friend, however, left early.",
"q": [
[
"The concert started on time.",
"F"
],
[
"The speaker's friend did not stay until the end.",
"T"
],
[
"It was the band's last tour.",
"N"
]
]
},
{
"t": "Studying abroad",
"s": "Last summer I spent three weeks at a language school in Malta. Lessons were only in the mornings, so afternoons were free. I learned more from my host family at dinner than from the textbook. I'm not sure I'd choose July again: it was unbearably hot.",
"q": [
[
"Classes lasted all day.",
"F"
],
[
"The speaker found talking to the hosts useful.",
"T"
],
[
"The host family had children.",
"N"
]
]
},
{
"t": "First job",
"s": "I deliver newspapers before school. The money isn't much, but it's mine. The hardest part is January, when it's dark and the pavements are icy. My parents agreed on one condition: if my marks fall, I stop.",
"q": [
[
"The speaker works after lessons.",
"F"
],
[
"The parents set a condition.",
"T"
],
[
"The speaker is saving for a bicycle.",
"N"
]
]
},
{
"t": "Online course",
"s": "I signed up for a free photography course online. There are eight lessons, and you upload a picture after each one. Other students comment on it, which scared me at first. Their advice has been kind and surprisingly useful. I'm on lesson five.",
"q": [
[
"The course has to be paid for.",
"F"
],
[
"Other learners give feedback.",
"T"
],
[
"The speaker wants to become a professional photographer.",
"N"
]
]
},
{
"t": "Neighbours",
"s": "Our neighbour, Mr Orlov, is seventy-eight and grows tomatoes on his balcony. He gives us far more than we can eat. In return I sort out his computer. Last week he asked me to teach him video calls so that he can see his grandson.",
"q": [
[
"The neighbour shares what he grows.",
"T"
],
[
"The speaker gives the neighbour nothing in return.",
"F"
],
[
"The grandson lives abroad.",
"N"
]
]
},
{
"t": "Sports day",
"s": "I was supposed to run the relay, but I twisted my ankle the day before. Instead I kept the score, which turned out to be more fun than I'd imagined. Our team came second. Everyone blamed the wind, but honestly the others were faster.",
"q": [
[
"The speaker ran in the relay.",
"F"
],
[
"The speaker thinks the winners were quicker.",
"T"
],
[
"The speaker's ankle still hurts.",
"N"
]
]
},
{
"t": "Cooking",
"s": "My father decided we would each cook one dinner a week. My first attempt was pasta that stuck together in one lump. I've since learnt three proper dishes. My sister still orders pizza and pretends she made it.",
"q": [
[
"The idea was the speaker's.",
"F"
],
[
"The speaker's cooking has improved.",
"T"
],
[
"The sister dislikes pasta.",
"N"
]
]
},
{
"t": "Library",
"s": "Our town library nearly closed last year. Now it lends games and tools as well as books, and there's a quiet room for homework. It's busier than I've ever seen it. The only thing I'd change is the closing time: six o'clock is too early.",
"q": [
[
"The library lends only books.",
"F"
],
[
"The speaker would like it to stay open later.",
"T"
],
[
"The city paid for the changes.",
"N"
]
]
},
{
"t": "Weather",
"s": "We had planned a picnic for Sunday, and the forecast promised sunshine. It started pouring at noon. We ended up eating sandwiches on the floor of my friend's garage, playing cards and listening to the rain. It was the best Sunday of the month.",
"q": [
[
"The forecast was wrong.",
"T"
],
[
"The friends went home when it rained.",
"F"
],
[
"The garage belongs to the friend's uncle.",
"N"
]
]
},
{
"t": "Saving money",
"s": "I wanted new headphones, so for three months I wrote down everything I spent. I was shocked: most of my money went on snacks. I started taking food from home. I got the headphones in half the time I'd expected.",
"q": [
[
"The speaker recorded expenses.",
"T"
],
[
"Most money had gone on transport.",
"F"
],
[
"The headphones were bought online.",
"N"
]
]
},
{
"t": "Drama club",
"s": "I joined the drama club only because my friend didn't want to go alone. She gave up after two weeks. I stayed, and in May I'm playing a detective. I still feel sick before going on stage, but less than I used to.",
"q": [
[
"The speaker joined because of a love of acting.",
"F"
],
[
"The friend left the club.",
"T"
],
[
"The play was written by a student.",
"N"
]
]
},
{
"t": "Public transport",
"s": "The new cycle path means I can ride to school in twenty minutes. By bus it takes thirty-five. My mother was worried about traffic, but the path is separated from the road. In winter I'll probably go back to the bus.",
"q": [
[
"Cycling is quicker than the bus.",
"T"
],
[
"The speaker intends to cycle all year.",
"F"
],
[
"The bus fare has gone up.",
"N"
]
]
},
{
"t": "Reading habits",
"s": "I used to think poetry was boring. Then our teacher played a recording of an actor reading it, and it sounded like a conversation. I borrowed a collection that afternoon. I don't understand all of it, and I've stopped worrying about that.",
"q": [
[
"The speaker always liked poetry.",
"F"
],
[
"Hearing it aloud changed the speaker's opinion.",
"T"
],
[
"The speaker has started writing poems.",
"N"
]
]
},
{
"t": "Exam nerves",
"s": "Before my last big test I couldn't eat or sleep. My sister told me to write down the worst thing that could happen. On paper it looked much smaller. Then I made a plan for the week. I still felt nervous, but I could work.",
"q": [
[
"The advice came from the speaker's sister.",
"T"
],
[
"The nerves disappeared completely.",
"F"
],
[
"The speaker got the highest mark.",
"N"
]
]
},
{
"t": "Graduation",
"s": "Our class is organising the end-of-year party ourselves. I'm in charge of music, which means everyone has an opinion for me. We've saved money by using the school hall. My only rule is that nobody touches the speakers.",
"q": [
[
"Pupils are arranging the party.",
"T"
],
[
"The party will be at a restaurant.",
"F"
],
[
"Parents are invited.",
"N"
]
]
}
];
const READ=[
{
"t": "Night owls",
"s": "Teenagers are often called lazy for sleeping late. Researchers, however, point out that the body clock shifts during adolescence, so many young people do not feel sleepy until late at night. Some schools abroad have moved the first lesson to nine o'clock and report better attention in class.",
"q": [
[
"Laziness is the only reason teenagers sleep late.",
"F"
],
[
"Some schools now begin later.",
"T"
],
[
"Exam results at these schools have doubled.",
"N"
]
]
},
{
"t": "City bees",
"s": "Beehives are appearing on the roofs of offices and hotels. City bees often find a wider variety of flowers in parks and gardens than bees in farmland do. Experts warn, though, that too many hives in one area can leave all the bees hungry.",
"q": [
[
"Cities may offer bees varied food.",
"T"
],
[
"More hives are always better.",
"F"
],
[
"City honey is more expensive.",
"N"
]
]
},
{
"t": "Slow travel",
"s": "A growing number of tourists prefer to stay in one place for longer instead of rushing between sights. They rent a room, shop at the local market and learn a few phrases. It is not necessarily cheaper, but many say they return home rested.",
"q": [
[
"Slow travellers try to see as many sights as possible.",
"F"
],
[
"Some learn a little of the local language.",
"T"
],
[
"Most slow travellers are retired.",
"N"
]
]
},
{
"t": "Paper notes",
"s": "In one well-known study, students who took notes by hand did better on questions about ideas than students who typed. Typing makes it easy to copy every word without thinking. Later research found the difference to be smaller than first reported.",
"q": [
[
"Typing can encourage copying without thought.",
"T"
],
[
"Later work showed an even bigger difference.",
"F"
],
[
"The first study was done with schoolchildren.",
"N"
]
]
},
{
"t": "Repair cafés",
"s": "At a repair café, visitors bring broken lamps, toasters or jeans, and volunteers help to fix them. Nobody pays for the work, although donations are welcome. Organisers say the aim is not only to cut waste but also to pass on skills.",
"q": [
[
"Volunteers charge a fixed fee.",
"F"
],
[
"Teaching skills is one of the goals.",
"T"
],
[
"The first repair café opened in London.",
"N"
]
]
},
{
"t": "Left-handers",
"s": "About one person in ten is left-handed. In the past many children were forced to write with their right hand. Today schools usually let them choose, and shops sell left-handed scissors. Some sports even give left-handers an advantage.",
"q": [
[
"Left-handers are roughly ten percent of people.",
"T"
],
[
"Children have always been free to choose.",
"F"
],
[
"Left-handers are better at maths.",
"N"
]
]
},
{
"t": "Night markets",
"s": "Night markets began as places where workers could buy cheap food after a long day. Now they attract tourists as well. Traders say the hours are tiring and the income depends heavily on the weather.",
"q": [
[
"Night markets first served working people.",
"T"
],
[
"Traders describe their work as easy.",
"F"
],
[
"Most traders have a second job.",
"N"
]
]
},
{
"t": "Digital detox",
"s": "A weekend without screens sounds simple, yet many people find the first hours surprisingly difficult. Those who finish often report sleeping better. Psychologists add that small daily limits may work better than one heroic weekend.",
"q": [
[
"The start is often hard.",
"T"
],
[
"Experts say one weekend is the best method.",
"F"
],
[
"Adults find it harder than teenagers.",
"N"
]
]
},
{
"t": "Community gardens",
"s": "An empty piece of land in the middle of a housing estate can become a garden shared by neighbours. Members grow vegetables, but they also meet people they would never have spoken to. Waiting lists in big cities can be long.",
"q": [
[
"Gardens help neighbours get to know each other.",
"T"
],
[
"Anyone can get a plot immediately.",
"F"
],
[
"The vegetables are sold at markets.",
"N"
]
]
},
{
"t": "Museum late nights",
"s": "Several museums now stay open until midnight once a month, with music and short talks. Young adults, who rarely visit during the day, make up a large part of the audience. Critics say noise spoils the exhibits for others.",
"q": [
[
"The late openings attract young adults.",
"T"
],
[
"Everyone welcomes the change.",
"F"
],
[
"Entry is free on these nights.",
"N"
]
]
},
{
"t": "Cold showers",
"s": "Some people start the day with a cold shower, hoping to become healthier. One large study found that they took fewer days off work, although they did not become ill any less often. Anyone with heart trouble should ask a doctor first.",
"q": [
[
"The study showed people fell ill less often.",
"F"
],
[
"People with heart problems need medical advice.",
"T"
],
[
"Cold showers help people lose weight.",
"N"
]
]
},
{
"t": "Second-hand clothes",
"s": "Buying used clothes was once seen as a sign that money was short. Today many students do it by choice, to save money and to find things nobody else is wearing. Some charity shops complain that the quality of donations has fallen.",
"q": [
[
"Attitudes to second-hand clothes have changed.",
"T"
],
[
"Students only buy used clothes because they are poor.",
"F"
],
[
"Online shops sell most second-hand clothes.",
"N"
]
]
},
{
"t": "Birdsong",
"s": "Scientists have noticed that some birds in noisy cities sing at a higher pitch than birds of the same species in the countryside. This helps them to be heard over traffic. During quiet periods some returned to softer, lower songs.",
"q": [
[
"Noise can affect the way birds sing.",
"T"
],
[
"The change in song was permanent in all cases.",
"F"
],
[
"Country birds live longer.",
"N"
]
]
},
{
"t": "Board games",
"s": "Board games were expected to disappear when computer games arrived. Instead, sales have grown, and cafés where you can borrow a game have opened in many cities. Players often say they like sitting face to face.",
"q": [
[
"Computer games destroyed the board game market.",
"F"
],
[
"Players value meeting in person.",
"T"
],
[
"Chess is the most borrowed game.",
"N"
]
]
},
{
"t": "Water on the Moon",
"s": "Spacecraft have found ice in deep craters near the Moon's south pole, where sunlight never reaches. If it can be collected, it might supply drinking water and even fuel. How much ice there is remains uncertain.",
"q": [
[
"The ice is in places without sunlight.",
"T"
],
[
"Scientists know exactly how much ice there is.",
"F"
],
[
"The first base will be built next year.",
"N"
]
]
},
{
"t": "Handwritten letters",
"s": "A club in one town matches teenagers with elderly pen friends. Letters take a week to arrive, and members say the waiting is part of the pleasure. Several pairs have now met, although meeting is not required.",
"q": [
[
"Members must meet their pen friends.",
"F"
],
[
"Some members enjoy waiting for letters.",
"T"
],
[
"The club was started by a teenager.",
"N"
]
]
},
{
"t": "Green roofs",
"s": "A roof covered with plants keeps a building cooler in summer and warmer in winter. It also soaks up rain. The main drawbacks are the cost of building it and the extra weight, which old houses may not be able to carry.",
"q": [
[
"Green roofs help control temperature.",
"T"
],
[
"Any old house can easily have one.",
"F"
],
[
"Governments pay for most green roofs.",
"N"
]
]
},
{
"t": "Memory and smell",
"s": "A familiar smell can bring back a scene from childhood more vividly than a photograph. One reason is that the part of the brain that processes smell is closely linked to areas involved in memory and emotion.",
"q": [
[
"Smells can trigger strong memories.",
"T"
],
[
"Smell and memory are processed in unconnected areas.",
"F"
],
[
"Women remember smells better than men.",
"N"
]
]
},
{
"t": "Volunteer tourism",
"s": "Some travellers pay to work abroad for a few weeks, building schools or caring for animals. Critics argue that untrained visitors can do more harm than good. They advise checking who really benefits before signing up.",
"q": [
[
"Volunteers usually receive a salary.",
"F"
],
[
"Critics suggest investigating projects first.",
"T"
],
[
"Most projects are in Asia.",
"N"
]
]
},
{
"t": "Walking meetings",
"s": "A few companies encourage staff to hold meetings on foot. Employees say ideas come more easily outdoors. The method is less useful when there are many people or documents to study.",
"q": [
[
"Some workers find walking helps them think.",
"T"
],
[
"Walking meetings suit large groups best.",
"F"
],
[
"Meetings have become shorter everywhere.",
"N"
]
]
},
{
"t": "Young inventors",
"s": "A fifteen-year-old who noticed that her grandfather struggled to hold a cup designed a spoon and mug that are easier to grip. Her teacher helped her print the first models. A local firm is now testing them.",
"q": [
[
"The idea came from a family problem.",
"T"
],
[
"She produced the first models without any help.",
"F"
],
[
"The products are already sold worldwide.",
"N"
]
]
},
{
"t": "Last-minute study",
"s": "Studying all night before a test may feel productive, but facts learned this way fade quickly. Spreading the same hours over several days, and testing yourself, leads to longer-lasting knowledge.",
"q": [
[
"Cramming gives lasting knowledge.",
"F"
],
[
"Self-testing is recommended.",
"T"
],
[
"Morning study is better than evening study.",
"N"
]
]
}
];
