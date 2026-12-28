// "~" is a story with [blanks], and each "*" line answers one blank ("-" means no word, "/" separates answers that both work).
// ">" asks for a changed sentence, and "&" lists another accepted answer.
(window.BANK = window.BANK || []).push(String.raw`
# article-choice | Nouns and articles | A, the, or nothing: stories | Ask three questions. Can I count it, and is it just one? Then it needs a word in front. Does the listener know which one? Use "the." If not, use "a" or "an." Talking about all of them, or something you can't count, in general? Use nothing.
~ I bought [] car last week. [] car is red. I love [] red cars.
* a | It's one car, and the listener hasn't heard about it yet.
* the | Now we both know which car: the one I just mentioned.
* - | This means red cars in general, so there's no article.
~ She has [] cat and [] dog. [] cat is friendly, but [] dog isn't.
* a | First mention of one cat.
* a | First mention of one dog.
* the | It's the cat we just heard about.
* the | It's the dog we just heard about.
~ We stayed at [] hotel in Miami. [] hotel was cheap, but it didn't serve [] breakfast.
* a | It's one hotel, mentioned for the first time.
* the | We know which hotel now.
* - | Meals usually take no article.
~ [] water is good for you, but don't drink [] water in that bottle.
* - | This means water in general, and you can't count it.
* the | "In that bottle" tells us exactly which water.
~ He's [] engineer. He works for [] company in Ohio. [] company makes [] tires.
* an | Jobs need "a" or "an," and "engineer" starts with a vowel sound.
* a | It's one company, mentioned for the first time.
* the | We know which company now.
* - | This means tires in general, more than one.
~ I packed [] apple and [] sandwich. [] apple was fine, but [] sandwich was soggy.
* an | One apple, first mention, and it starts with a vowel sound.
* a | One sandwich, first mention.
* the | It's the apple I just mentioned.
* the | It's the sandwich I just mentioned.
~ [] sun was out, so we walked down [] Main Street and got [] ice cream cone.
* the | There's only one sun.
* - | Street names take no article.
* an | One cone, first mention, and "ice" starts with a vowel sound.
~ What's [] capital of [] Canada? That's [] easy question.
* the | A country has only one capital, so it's "the capital."
* - | Most country names take no article.
* an | It's one of many easy questions, and "easy" starts with a vowel sound.
~ There's [] man at [] front door. He says he has [] package for you.
* a | We don't know who he is yet.
* the | The house has one front door, and we both know it.
* a | It's one package you haven't heard about.
~ [] dogs are great pets, but [] dogs next door bark all [] night.
* - | This means dogs in general.
* the | "Next door" tells us exactly which dogs.
* - | "All night" and "all day" take no article.
~ It was [] best trip of my life. We saw [] Grand Canyon and slept in [] tiny cabin.
* the | Superlatives like "best" take "the."
* the | "The Grand Canyon" always has "the" in its name.
* a | It's one cabin, mentioned for the first time.
~ I'm looking for [] job. I need [] money, because [] rent on my apartment went up.
* a | Any job, not one you both know about.
* -/the | No article for money in general, or "the money" for the specific money you need for rent.
* the | "On my apartment" tells us exactly which rent.
~ She plays [] soccer twice [] week. Her team won [] last game.
* - | Sports take no article.
* a | Rates use "a": twice a week, once a day.
* the | "The last game" means the most recent game here. A singular countable noun like "game" needs an article.
~ This soup needs [] salt. Can you pass me [] salt?
* - | You can't count salt, and this is just some amount of it.
* the | It's the salt on this table, and we both see it.
~ My brother is in [] college. He wants to be [] teacher and work with [] kids.
* - | "In college" means he's a student there.
* a | Jobs need "a" or "an."
* - | This means kids in general.

# same-noun | Nouns and articles | Same word, different meaning | The article changes what you mean. "Coffee" is coffee everywhere, "the coffee" is the coffee we both know about, and "a coffee" is one cup.
? ___ is bad for your sleep. (coffee everywhere, in general)
+ Coffee | General and uncountable, so there's no article.
- The coffee | t | That means one particular pot of coffee.
- A coffee | . | That means one cup.
? ___ you made this morning was great.
+ The coffee | "You made this morning" tells us which coffee.
- Coffee | c | It's one specific pot, so it needs "the."
- A coffee | . | We know exactly which one, so it isn't "a."
? She's ___ right now, learning math. (She's a student there, not a visitor.)
+ at school | With no article, it means she's there as a student.
- at the school | . | "At the school" points to the building; it doesn't say she's enrolled there.
- at a school | . | That's any school building.
? The plumber is ___ fixing a pipe. (He isn't a student.)
+ at the school | He's at the building for work, not enrolled there, so "at the school" takes "the."
& The plumber is fixing a pipe at the school.
- at school | . | No "the" makes it sound like he's a student, which he isn't.
- on school | t | The preposition is "at."
? He went ___ early because he was tired. (to sleep)
+ to bed | "Go to bed" means go to sleep.
- to the bed | t | That means he walked over to a piece of furniture.
- to a bed | t | That means he went to some random bed.
? ___ is short, so enjoy it. (everyone's life)
+ Life | Big ideas in general take no article.
- The life | t | "The life" needs something after it, like "the life of a king."
- A life | . | That's one person's life.
? ___ of a nurse is busy.
+ The life | "Of a nurse" tells us which kind of life, so it takes "the."
- Life | c | With "of a nurse" after it, you need "the."
- Lifes | b | It isn't plural here, and the plural is "lives."
? I love ___. (all music)
+ music | Music in general takes no article.
- the music | t | That means the music that's playing now.
- musics | t | "Music" is uncountable.
? I love ___ in this movie.
+ the music | "In this movie" tells us which music.
- music | c | It's specific, so it needs "the."
- a music | t | "Music" is uncountable, so it never takes "a."
? Could I get ___? (ordering one cup of tea)
+ a tea | When you order, "a tea" means one cup of tea.
- the tea | . | That sounds like there's one special tea you already discussed.
- one teas | b | One takes a singular noun.

# always-plural | Nouns and articles | Always plural, and irregular plurals | Things with two matching parts are plural: pants, scissors, glasses. To count them, say "a pair of." Some nouns change in their own way: mouse → mice, knife → knives.
! These scissors [is] too dull. | are | "Scissors" is always plural.
! I need [a] new pants for work. | some | "Pants" is plural, so use "some," "a pair of," or no determiner: "I need new pants."
& I need a pair of new pants for work.
& I need new pants for work.
! She bought two [pair] of jeans. | pairs | You're counting pairs, so "pair" takes -s.
! My glasses [is] on the desk. | are | The glasses you wear are always plural.
! I like your [short]. Where did you get them? | shorts | The clothing is always "shorts."
! We found three [mouses] in the garage. | mice | One mouse, two mice.
! A few [gooses] were crossing the road. | geese | The plural of goose is geese, not "gooses."
! The [knifes] are in the top drawer. | knives | Knife → knives, wife → wives, life → lives.
! The storm damaged a lot of [rooves]. | roofs | Not every -f word changes: roofs, chiefs, beliefs.
! He has lots of new [clothe]. | clothes | "Clothes" is always plural. For one, say "a piece of clothing."
! Put your [pajama] on and brush your teeth. | pajamas | "Pajamas" is plural, like pants.

# both-ways | Nouns and articles | Words you can count or not | Some words change meaning. Glass is a material, and a glass is something you drink from. Time is minutes and hours, and three times means on three occasions.
? I've seen that movie three ___.
+ times | Occasions can be counted: once, twice, three times.
- time | c | Here you're counting occasions, so it takes -s.
- of times | . | There's no "of" after the number.
? We don't have much ___.
+ time | Minutes and hours as a whole can't be counted.
- times | t | "Much" goes with uncountable words, so there's no -s.
- a time | t | Uncountable words don't take "a."
? Can I have ___ of water?
+ a glass | A glass is one container, and you can count those.
- glass | c | One container needs "a."
- a glasses | b | "A" means one, so there's no plural.
? The table is made of ___.
+ glass | The material can't be counted.
- a glass | t | That means it's made from one drinking glass.
- glasses | . | That means it's made of drinking glasses, or something you wear.
? There's ___ all over my black coat. (a cat did this)
+ hair | Hair as a mass can't be counted.
- a hair | . | That's one single strand, which can't be "all over."
- hairs | t | "Hairs" means individual strands: "There are cat hairs on my coat." With "There's" and a mass of it, use "hair."
? She has a lot of ___ in sales. (knowledge from years of work, not a list of events)
+ experience | Knowledge from work can't be counted.
- experiences | t | "Experiences" are separate events that happened to you.
- an experience | . | That's one event.
? We had some great ___ on our trip. (separate events, not work knowledge)
+ experiences | Separate events can be counted.
- experience | . | That's knowledge from work, not events on a trip.
- of experiences | t | There's no "of" here.
? We had ___ for dinner. (chicken meat, not a whole bird)
+ chicken | As food, it can't be counted.
- a chicken | . | "A chicken" means a whole bird or a live one. The hint says meat, so use "chicken."
- the chickens | . | That means certain birds we know.
? I need ___ to write on. (paper as a material, not a sheet or a document)
+ some paper | As a material, it can't be counted.
- a paper | t | "A paper" usually means a newspaper, essay, or document. For material, say "some paper" or "a piece of paper."
- papers | t | "Papers" means documents.
? There isn't enough ___ for the couch.
+ room | "Room" can mean space, and then it can't be counted.
- rooms | t | That means bedrooms and kitchens.
- a room | t | "Enough" goes straight before the noun.

# one-or-many | Nouns and articles | Singular or plural? | Singular: after a, one, each, every, and another, and when a number describes a noun. Plural: after two or more, many, several, a few, both, these, and "one of the."
! Every [days] I walk to work. | day | "Every" takes a singular noun.
! Each [players] gets a jersey. | player | "Each" looks at them one at a time, so it's singular.
! It's a ten-[minutes] walk. | minute | Before a noun, the measurement is singular: a ten-minute walk.
! The walk takes ten [minute]. | minutes | After the verb, it's a normal plural.
! We need several [chair] for the party. | chairs | "Several" means more than two, so use the plural.
! Both [car] are in the shop. | cars | "Both" means two, so use the plural.
! He's one of the nicest [guy] I know. | guys | "One of the" picks from a group, so the noun is plural.
! I waited for one and a half [hour]. | hours | Anything more than one is plural, even one and a half.
! There are zero [reason] to worry. | reasons | Zero takes a plural noun.
! I'll have another [cookies], please. | cookie | "Another" means one more, so it's singular.
! Many [person] work from home now. | people | "Many" needs a plural: one person, many people.
! I have [much] friends here. | many | Friends can be counted.

# patterns | Building sentences | Basic sentence patterns | Every sentence needs who or what first, then the verb. After that: a thing (I like coffee), a description with "be" (She is tired), or a place and time at the end.
> Make a full sentence: she / like / coffee
+ She likes coffee. | Who + action + thing. "She" makes the verb take -s.
- She like coffee. | c | "She" needs -s on the verb.
- She coffee likes. | t | The verb goes before the thing.
> Make a full sentence: my brother / tired
+ My brother is tired. | Who + be + description.
& My brother's tired.
- My brother tired. | c | A description needs a form of "be."
- Is tired my brother. | t | The subject goes first.
> Make a full sentence: they / live / in Chicago
+ They live in Chicago. | Who + action + place.
- They in Chicago live. | t | The place goes after the verb.
- They lives in Chicago. | . | "They" takes no -s.
> Make a full sentence: he / a doctor
+ He is a doctor. | Who + be + a + job.
- He doctor. | c | It needs both "is" and "a."
- He is doctor. | t | Jobs need "a" or "an."
> Make a full sentence: there / two dogs / in the yard
+ There are two dogs in the yard. | There + be + thing + place. Two dogs means "are."
- There is two dogs in the yard. | . | "Two dogs" is plural.
- Have two dogs in the yard. | t | English uses "there are" for this.
> Make a full sentence: my mom / give / me / a ride / every day
+ My mom gives me a ride every day. | Who + action + person + thing + time.
& Every day my mom gives me a ride.
& My mom gives a ride to me every day.
- My mom give me a ride every day. | c | "My mom" is "she," so the verb takes -s.
- My mom gives a ride me every day. | t | The person comes before the thing.
> Make a full sentence: it / cold / today
+ It is cold today. | Weather needs "it" as the subject.
& Today it is cold.
& Today it's cold.
- Is cold today. | t | English needs a subject, even an empty one.
- It cold today. | c | The verb "is" is missing.
> Make a full sentence: we / eat / dinner / at home / on Sundays
+ We eat dinner at home on Sundays. | Who + action + thing + place + time.
& On Sundays we eat dinner at home.
- We eat at home dinner on Sundays. | t | The thing comes right after the verb.
- We on Sundays dinner at home eat. | t | The verb comes right after the subject.
> Make a full sentence: the food / smell / good
+ The food smells good. | Who or what + smell, look, or feel + description.
- The food smell good. | c | "The food" is "it," so the verb takes -s.
- The food smells well. | . | "Smell" takes an adjective: good.
> Make a full sentence: I / want / buy / a new phone
+ I want to buy a new phone. | Want + to + verb + thing.
- I want buy a new phone. | c | "To" goes between the two verbs.
- I want to buy new phone. | c | One phone needs "a."

# make-negative | Building sentences | Change it: make it negative | With "be" or a helper like can or will, just add "not." With any other verb, use don't, doesn't, or didn't plus the basic verb.
> Make it negative: She works here.
+ She doesn't work here. | "Doesn't" takes over the -s, so "works" becomes "work."
- She doesn't works here. | . | The -s is already in "doesn't."
- She not works here. | c | "Not" needs the helper "does."
> Make it negative: I'm hungry.
+ I'm not hungry. | With "be," just add "not."
- I don't hungry. | c | "Hungry" is an adjective, so it needs "be."
- I no hungry. | c | "No" can't make a sentence negative. Use "I'm not."
> Make it negative: They live nearby.
+ They don't live nearby. | "They" takes "don't."
- They doesn't live nearby. | . | "Doesn't" is for he, she, and it.
- They no live nearby. | c | "No" can't make a verb negative.
> Make it negative: He can swim.
+ He can't swim. | Helpers like "can" just add "not."
- He doesn't can swim. | t | "Can" is already a helper, so skip "doesn't."
- He can't swims. | . | No -s after "can't."
> Make it negative: We saw the movie.
+ We didn't see the movie. | "Didn't" holds the past, so "saw" goes back to "see."
- We didn't saw the movie. | b | The past is marked twice.
- We don't saw the movie. | c | For the past, use "didn't" plus "see."
> Make it negative: He has a car.
+ He doesn't have a car. | "Has" goes back to "have" after "doesn't."
- He doesn't has a car. | . | After "doesn't," use the basic verb.
- He hasn't a car. | m | It's an old British pattern. Americans say "doesn't have."
> Make it negative: It was expensive.
+ It wasn't expensive. | "Was" is a form of "be," so just add "not."
- It didn't was expensive. | b | "Be" doesn't use "didn't."
- It not expensive. | c | The verb is missing.
> Make it negative: There are some chairs left.
+ There aren't any chairs left. | "Some" changes to "any" in a negative.
& There are no chairs left.
- There aren't no chairs left. | . | That's a double negative.
- There don't chairs left. | c | Keep "are" and add "not."
> Make it negative: Open the window.
+ Don't open the window. | Negative commands start with "don't."
- No open the window. | c | "No" can't make a verb negative.
- Not open the window. | c | It needs "do": don't.

# make-question | Building sentences | Change it: make it a question | With "be" or a helper, move it in front of the subject. With any other verb, put do, does, or did in front and use the basic verb.
> Make it a question: She works here.
+ Does she work here? | "Does" goes first and takes the -s with it.
- Does she works here? | . | Only "does" keeps the -s.
- Works she here? | m | English stopped asking this way centuries ago.
> Make it a question: They are ready.
+ Are they ready? | With "be," just switch the first two words.
- Do they ready? | c | "Ready" goes with "be," not "do."
- Do they are ready? | t | "Be" doesn't need "do."
> Make it a question: You like spicy food.
+ Do you like spicy food? | Put "do" in front.
- Are you like spicy food? | t | "Like" is an action here, so the helper is "do."
- Like you spicy food? | m | That's straight out of Shakespeare.
> Make it a question: He can drive.
+ Can he drive? | Helpers move to the front.
- Does he can drive? | t | "Can" is already a helper.
- Can he drives? | . | No -s after "can."
> Make it a question: You went home early.
+ Did you go home early? | "Did" takes the past, so "went" goes back to "go."
- Did you went home early? | b | The past is marked twice.
- Went you home early? | m | It needs "did."
> Make it a question: It was cold.
+ Was it cold? | With "was," just switch the order.
- Did it was cold? | b | "Be" doesn't use "did."
- Did it cold? | c | "Cold" needs a form of "be."
> Make it a question: There is a bathroom here.
+ Is there a bathroom here? | "Is" moves in front of "there."
- Does there a bathroom here? | c | "There is" uses "be," not "do."
- Has here a bathroom? | t | English uses "is there."
> Ask about the place: She lives in Dallas. (Start with "where.")
+ Where does she live? | Question word + does + subject + basic verb.
- Where she lives? | c | The helper "does" is missing.
- Where does she lives? | . | "Does" already has the -s.
> Ask about the time: The store closes at nine. (Start with "when.")
+ When does the store close? | Question word + does + subject + basic verb.
- When closes the store? | m | Modern English needs "does."
- When the store closes? | c | The helper "does" is missing.
> Ask about the thing: He bought a truck. (Start with "what.")
+ What did he buy? | "Did" takes the past, so "bought" goes back to "buy."
- What did he bought? | b | The past is marked twice.
- What he bought? | c | The helper "did" is missing.
> Ask about the person: Maria called you. (Start with "who.")
+ Who called you? | "Who" replaces the subject, so there's no "did."
- Who calls you? | . | "Calls" is present tense. The statement is past, so use "called."
- Who did called you? | b | "Did" never goes with a past form.

# change-time | Building sentences | Change it: past, now, and future | The verb has to show the time, even when a time word is already there. Past: went. Right now: am going. Every day: go. Future: am going to go, or will go.
> Change it to yesterday: I go to work.
+ I went to work yesterday. | Go → went.
& Yesterday I went to work.
- I go to work yesterday. | c | "Yesterday" doesn't do the job alone. The verb has to change.
- I goed to work yesterday. | b | "Go" is irregular.
> Change it to right now: She cooks dinner.
+ She is cooking dinner right now. | Right now takes "is" plus -ing.
& Right now she is cooking dinner.
& Right now she's cooking dinner.
- She cooking dinner right now. | c | "Is" is missing.
- She cooks dinner right now. | t | That form is for habits.
> Change it to every day: He is running in the park.
+ He runs in the park every day. | Habits take the simple present, with -s for "he."
& Every day he runs in the park.
- He run in the park every day. | c | "He" needs the -s.
- He is run in the park every day. | c | It mixes two patterns. A habit is just "runs."
> Change it to tomorrow, with "going to": We visit my aunt.
+ We are going to visit my aunt tomorrow. | Be + going to + basic verb.
& Tomorrow we are going to visit my aunt.
& Tomorrow we're going to visit my aunt.
- We going to visit my aunt tomorrow. | c | "Are" is missing.
- We are going visit my aunt tomorrow. | c | "To" is missing.
> Change it to the future, with "will": I help you.
+ I will help you. | Will + basic verb.
- I will to help you. | t | There's no "to" after "will."
- I will helping you. | b | "Will" takes the basic verb.
> Change it to last week: They are busy.
+ They were busy last week. | Are → were.
& Last week they were busy.
- They are busy last week. | c | The verb has to change too.
- They was busy last week. | . | "They" takes "were."
> Change it to last night: She doesn't sleep well.
+ She didn't sleep well last night. | "Doesn't" becomes "didn't," and the verb stays basic.
& Last night she didn't sleep well.
- She didn't slept well last night. | b | The past is marked twice.
- She doesn't sleep well last night. | c | The helper has to show the past.
> Change it to yesterday: Do you eat lunch?
+ Did you eat lunch yesterday? | "Do" becomes "did," and the verb stays basic.
- Did you ate lunch yesterday? | b | "Did" already has the past.
- Do you eat lunch yesterday? | c | The helper has to show the past.
> Add "since 2020": I work here.
+ I have worked here since 2020. | It started in the past and is still true.
& I have been working here since 2020.
& I've been working here since 2020.
- I work here since 2020. | t | English needs "have worked" with "since."
- I am working here since 2020. | t | "Since" needs "have been working."
> Change "I" to "she": I have two kids and I work nights.
+ She has two kids and she works nights. | Both verbs change: have → has, work → works.
& She has two kids and works nights.
- She have two kids and she work nights. | c | Both verbs need to change for "she."
- She has two kids and she work nights. | c | The second verb needs its -s too.

# join | Building sentences | Change it: join two sentences | Use and to add, but to contrast, so for a result, and because for a reason. Use who for people and that for things, and don't repeat the pronoun.
> Join them with "so": I was tired. I went home.
+ I was tired, so I went home. | "So" comes before the result.
- So I was tired, I went home. | . | "So" goes before the result, not the reason.
- Because I was tired, so I went home. | t | Use one connector, not two.
> Join them with "because" in the middle: I went home. I was tired.
+ I went home because I was tired. | "Because" comes before the reason.
- I was tired because I went home. | . | That switches the reason and the result.
- I went home because of I was tired. | t | "Because of" goes before a noun, not a sentence.
> Join them with "but": I like the car. It costs too much.
+ I like the car, but it costs too much. | "But" shows a contrast.
- I like the car, but costs too much. | c | The second part needs its subject, "it."
- Although I like the car, but it costs too much. | t | Use "although" or "but," not both.
> Join them with "when" at the start: I got home. The phone rang.
+ When I got home, the phone rang. | "When" sets the time for the main action.
- When I got home, and the phone rang. | t | "When" already joins them, so drop "and."
- When I get home, the phone rang. | c | Both verbs need the past.
> Join them with "who": I have a friend. He speaks French.
+ I have a friend who speaks French. | "Who" replaces "he."
- I have a friend who he speaks French. | t | "Who" and "he" are the same person.
- I have a friend speaks French. | c | "Who" is missing.
> Join them with "that": This is the book. I bought it.
+ This is the book that I bought. | "That" replaces "it."
- This is the book that I bought it. | t | "That" and "it" are the same thing.
- This is the book what I bought. | . | "What" can't follow a noun.
> Join them with "if" at the start: It rains tomorrow. We'll stay home.
+ If it rains tomorrow, we'll stay home. | "If" plus the present, then "will."
- If it will rain tomorrow, we'll stay home. | t | "Will" doesn't go in the "if" part.
- If it rains tomorrow, then so we'll stay home. | t | "If" doesn't need "so."
> Join them with "to": I went to the store. I wanted to buy milk.
+ I went to the store to buy milk. | To + verb gives the purpose.
- I went to the store for buy milk. | t | Purpose takes "to" before a verb.
- I went to the store for to buy milk. | m | "For to" sounds like an old sea song.
> Put it inside the question "Do you know": Where is the bank?
+ Do you know where the bank is? | Inside another question, use normal order: subject, then verb.
- Do you know where is the bank? | t | The verb goes to the end here.
- Do you know where the bank? | c | The verb "is" is missing.
> Put it after "I don't know": What does he want?
+ I don't know what he wants. | Drop "does," and the -s goes back on the verb.
- I don't know what does he want. | t | It's not a question anymore, so drop "does."
- I don't know what he want. | c | Without "does," the verb needs its -s.
`);
