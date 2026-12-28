// Fills in the smaller rules inside each topic. "@ id" adds questions to a topic that already exists.
(window.BANK = window.BANK || []).push(String.raw`
@ plurals
! We visited three [citys] in one week. | cities | Consonant plus y changes to -ies: city → cities.
! I've been here for five [daies]. | days | Vowel plus y just adds -s: day → days.
! She has two [watchs]. | watches | After ch, sh, s, x, or z, add -es.
! I need a pound of [potatos]. | potatoes | Potato and tomato add -es. Most newer -o words just add -s: photos, videos.
! We caught six [fishes] for dinner. | fish | Fish, sheep, and deer usually stay the same in the plural. "Fishes" is for different species.
! Three [womans] work in my office. | women | One woman, two women.
! The dentist pulled two of my [tooths]. | teeth | One tooth, two teeth.

@ uncountable
! The gym just got new [equipments]. | equipment | "Equipment" is uncountable and never takes -s.
! Put your [luggages] in the trunk. | luggage | "Luggage" is uncountable. Count bags or suitcases instead.
! I found two [breads] on the counter. | loaves of bread | Bread is uncountable, so count loaves, slices, or pieces.
& I found two slices of bread on the counter.
& I found two pieces of bread on the counter.
! We had a lot of [funs] at the lake. | fun | "Fun" is uncountable.

@ a-an
! She has [a] MBA from Texas. | an | Go by sound. "MBA" starts with an "em" sound.
! He's [a] honest guy. | an | The h in "honest" is silent, so it starts with a vowel sound.
! I work out three times [the] week. | a | For rates, use "a": twice a day, $20 an hour.

@ the
! You're [an] only person who understands me. | the | "The only" always takes "the."
! We live on [a] second floor. | the | First, second, and last point to one specific thing, so use "the."
! We went to [a] same school. | the | "Same" always takes "the."

@ the-names
! We hiked in [Rockies] last summer. | the Rockies | Mountain ranges take "the." Single mountains don't.
! [Smiths] are coming for dinner. | The Smiths | Use "the" plus a plural last name for a whole family.
! He studies at [University] of Texas. | the University | Names built with "of" usually take "the."
! We swam in [the] Lake Michigan. | (delete) | Single lakes don't take "the."

@ possessives
! We went to [Tom's] and Ann's wedding. | Tom | When two people share one thing, only the last name takes 's: Tom and Ann's wedding.
! I need a good [night] sleep. | night's | Time expressions can take 's: a night's sleep, a week's pay.

@ quantifiers
! [Most of] people like music. | Most | People in general is "most people." "Most of" needs a word like "the," "my," or "these" before the noun: "most of the people."
! I have a [little] questions for you. | few | Questions are countable: a few questions, a little time.
? The class was boring, so ___ people came back.
+ few | Without "a," it's negative: almost nobody.
- a few | . | "A few" is positive: some people did. That doesn't fit "boring, so."
- little | . | "Little" is for uncountable things.
! A number of people [is] waiting outside. | are | "A number of" means several, so it's plural.
! The number of students [are] going down. | is | "The number of" is about one number, so it's singular.

@ pronoun-case
! My sister is older than [my]. | me | After "than," everyday English uses "me." "Than I am" also works.
& My sister is older than I am.
! Somebody left [its] phone on the table. | their | For a person whose gender you don't know, use "their."
! If anyone calls, tell [it] I'm out. | them | "They" and "them" work for one unknown person.

@ possessive-pronouns
! That red car is [her]. | hers | With no noun after it, use "hers."
! We painted [ours] house. | our | Before a noun, use "our."

@ it-there
! There [will] a meeting tomorrow at ten. | will be | The future of "there is" is "there will be."
! There [used] a movie theater here. | used to be | "There" needs a form of "be": there used to be.
! [There] takes an hour to get there. | It | Time uses "it takes."

@ reflexive
! Help [yourself], everyone! There's plenty of food. | yourselves | For more than one person, it's "yourselves."
! The kids made lunch by [theirselves]. | themselves | The standard word is "themselves."

@ relative-more
! That's the reason [which] I called. | why | "The reason why" or "the reason that" — or just "the reason I called."
& That's the reason I called.
& That's the reason that I called.
! I remember the day [which] we met. | when | Use "when" or "that" after a time, or leave the connector out: "the day we met."
& I remember the day that we met.
& I remember the day we met.
! He helped me move, [what] was really nice. | which | To comment on the whole idea before it, use a comma and "which."
! This is the house in [that] I grew up. | which | After a preposition, use "which," never "that."
! Everything [what] he said was true. | that | After everything, something, and all, use "that" — or leave it out.
& Everything he said was true.

@ this-that
! I've read [that] books already. | those | "Books" is plural, so it's "those."

@ be
! I [were] tired last night. | was | The past of "am" and "is" is "was."
! You [was] right about that. | were | "You" always takes "were."
! It's my first day, so I [nervous]. | am nervous | An adjective needs "be" before it.

@ third-person
! He [watchs] TV every night. | watches | After ch, sh, s, x, or z, add -es.
! She [don't] eat meat. | doesn't | He, she, and it take "doesn't."
! It [depend] on the traffic. | depends | "It" needs the -s too.

@ continuous
! I [am think] about changing jobs these days. | am thinking | "Think" can take -ing when it means considering something right now.
! We [are having] two dogs and a cat. | have | For owning something, "have" doesn't take -ing.
! He's staying with us until he [is finding] a place. | finds | After "until," use the simple present for the future.
! Why [do] you always complaining? | are | An -ing verb goes with "be." "Always" plus -ing shows annoyance.

@ agreement
! The police [is] on the way. | are | "Police" is always plural.
! Each of the rooms [have] a TV. | has | "Each" is singular, even with a plural after "of."
! One of my friends [live] in Texas. | lives | The subject is "one," so the verb takes -s.
! Either my brothers or my dad [are] driving. | is | With "or," match the closer subject. Here that's "my dad."
! There [is] too many people here. | are | "People" is plural, so it's "there are."

@ questions
! How often [you go] to the gym? | do you go | When a question word asks about the action, use do, does, or did before the subject.
! How come [did you leave] early? | you left | "How come" is the exception. It takes normal word order.
! Why [you don't] like it? | don't you | In a negative question, the helper and "not" go before the subject.
! [Whom] is calling? | Who | "Who" is the subject here. "Whom" can never be the subject.
! How long [it takes] to get there? | does it take | A direct question needs "does," and the verb loses its -s.

@ negatives
! I [can't] hardly hear you. | can | "Hardly" is already negative, so it goes with "can."
! She doesn't like it, and I don't [neither]. | either | After a negative verb, use "either."

@ past-regular
! I [likeed] the movie. | liked | If the verb already ends in e, just add -d.
! I [visit] my grandma last weekend. | visited | "Last weekend" is over, so add -ed.
! We [plaied] cards until midnight. | played | Vowel plus y keeps the y: played, stayed, enjoyed.

@ past-irregular
! She [bringed] a cake to the party. | brought | Bring → brought.
! He [catched] the ball. | caught | Catch → caught.
! We [drived] all night. | drove | Drive → drove → driven.
! They [flied] to Denver yesterday. | flew | Fly → flew → flown.
! I [forgetted] my wallet at home. | forgot | Forget → forgot → forgotten.
! She [telled] me the whole story. | told | Tell → told.
! He [payed] for dinner. | paid | Pay → paid, spelled with an i.
! I [sleeped] until noon. | slept | Sleep → slept. Keep → kept.
! We [spended] too much money. | spent | Spend → spent. Send → sent.
! She [weared] a red dress. | wore | Wear → wore → worn.
! I [feeled] sick all day yesterday. | felt | Feel → felt.
! He [falled] off his bike. | fell | Fall → fell → fallen.
! They [writed] me a nice letter. | wrote | Write → wrote → written.
! The glass [breaked] when I dropped it. | broke | Break → broke → broken.
! She [speaked] to the manager. | spoke | Speak → spoke → spoken.
! I [knowed] the answer. | knew | Know → knew → known. Grow, throw, and blow work the same way.
! We [drinked] all the coffee. | drank | Drink → drank → drunk. Sing, swim, and ring work the same way.
! He [choosed] the blue one. | chose | Choose → chose → chosen.

@ present-perfect
! This is the first time I [try] sushi. | 've tried | "The first time" up to now takes "have" plus a participle.
! I haven't seen her since she [has moved] away. | moved | The starting point after "since" takes the simple past.
! Have you [ate] lunch yet? | eaten | After "have," use the participle: eat → ate → eaten.
! She [have] just left. | has | "She" takes "has."

@ past-perfect
! When we arrived, the movie had already [start]. | started | After "had," use the participle.

@ used-to
! When I was little, we would [went] fishing every summer. | go | "Would" can describe a repeated past habit, and it takes the basic verb.
! There used to [being] a park here. | be | "Used to" takes the basic verb.

@ future
! I'm about [leaving]. Can I call you back? | to leave | "About to" plus a verb means in the next moment.
! Look at those clouds! It [rains] any minute now. | 's going to rain | When you can see it coming, use "going to."
! I promise I [don't] tell anyone. | won't | A promise about the future takes "won't."
! The car [doesn't will] start. | won't | The negative of "will" is "won't." It can also mean something refuses to work.

@ modals
! I [must] work late last night. | had to | "Must" has no past form for duty. Use "had to."
! Do you [must] wear a tie at work? | have to | After "do," use "have to."
! We didn't [had] to wait long. | have | After "didn't," use the basic verb.
! You ought [see] a doctor. | to see | "Ought" is the one that takes "to."
! He [cans] play the piano. | can | Modal verbs never take -s.
! You [don't must] park here. | can't | "Must" doesn't take "don't." For a rule, say "can't" or "must not."
& You mustn't park here.
& You must not park here.

@ conditionals
! If I [was knowing] the answer, I'd tell you. | knew | "Know" doesn't take -ing. An imaginary "if" takes the past: if I knew.
! If you [will need] anything, call me. | need | After "if," use the present for the future.
! If I had studied harder, I would [has] a better job now. | have | Past cause, present result: "had studied," then "would" + "have" (meaning possession) + noun.
! What if it [will rain] tomorrow? | rains | "What if" follows the same rule as "if," so use the present.

@ wish
! I wish it [will] stop raining. | would | To complain about something you want to change, use "wish" plus "would."
! If only I [have] more time! | had | "If only" works like "wish," so step back to the past.

@ passive
! The song was written [from] a teenager. | by | In the passive, the person who did it comes after "by."
! English [speaks] all over the world. | is spoken | English doesn't speak. People speak it, so use the passive.

@ passive-more
! These shirts need [wash]. | to be washed | "Need to be washed" or "need washing."
& These shirts need washing.
! The road is [been] repaired this week. | being | In progress and passive: is being + participle.
! It should have [be] done by now. | been | After "have," use "been."

@ gerund-infinitive
! [Smoke] is bad for you, so try to quit. | Smoking | When an action is the subject, use -ing.
! I decided [staying] home. | to stay | "Decide" takes "to."
! She told me to [don't] worry. | not | The negative of "to worry" is "not to worry" or, casually, "to not worry."
& She told me to not worry.
! I don't know how [fix] it. | to fix | Question word + to + verb: how to fix it, what to do.
! Let's go [to shopping] tomorrow. | shopping | Activities take "go" plus -ing: go shopping, go swimming.
! You need to avoid [to eat] late at night. | eating | "Avoid" takes -ing.
! He keeps [to call] me. | calling | "Keep" takes -ing.
! My doctor told me [eating] less salt. | to eat | Tell, ask, and advise take a person + to + verb.
! He seems [knowing] everybody. | to know | "Seem" takes "to" plus a verb.

@ reported
! He [said] me that he was busy. | told | "Tell" takes a person directly: "He told me." "Say" needs "to": "He said to me that..."
& He said to me that he was busy.
! She asked me [that I open] the window. | to open | Report a request with ask + person + to + verb.
! He said he [will] call me, but he never did. | would | In reported speech, "will" becomes "would."
! I asked her where [did she work]. | she worked | Inside another sentence, use normal word order with no "did."

@ tags
! I'm late, [amn't] I? | aren't | The tag for "I am" is "aren't I."
! There's a problem, isn't [it]? | there | The tag repeats "there."
! She can swim, [doesn't] she? | can't | The tag repeats the helper, and here that's "can."

@ word-order
! She bought [for me] a coffee. | me | "Bought me a coffee" or "bought a coffee for me."
& She bought a coffee for me.
! I [go always] to bed at ten. | always go | "Always" goes before the main verb.
! We [tomorrow are leaving] for Ohio. | are leaving tomorrow | Time usually goes at the end or at the very beginning, not between the subject and verb.
& Tomorrow we are leaving for Ohio.
& We are leaving for Ohio tomorrow.

@ adjectives
! It's a [wooden beautiful] table. | beautiful wooden | Opinion comes first and material goes last.
! Be quiet around the [asleep] baby. | sleeping | "Asleep" and "alone" can't go before a noun. Say "a sleeping baby."
! She works in a [cars] factory. | car | A noun describing another noun is usually singular.

@ comparatives
! I'm [happyer] than I was last year. | happier | Consonant plus y changes to -ier.
! My house is [more far] than yours. | farther | Far → farther → farthest.
! It's one of the best [movie] I've ever seen. | movies | "One of the best" picks from a group, so the noun is plural.
! This phone is the same [than] mine. | as | It's always "the same as."
! He drives [carefuller] than I do. | more carefully | Adverbs formed from adjectives with -ly usually use "more": more carefully.

@ adverbs
! She sings [beautiful]. | beautifully | It describes how she sings, so use the adverb.
! I haven't seen him [late]; I hope he's okay. | lately | "Lately" means recently. "Late" means not on time.
! They live [happy] in a small town. | happily | It describes how they live, so use the adverb.

@ too-enough
! It was [such] cold that we went home. | so | So + adjective + that. "Such" needs a noun after it.
! I have so [much] things to do today. | many | Things are countable, so it's "so many."
! It was such a [cold] that we went home. | cold day | "Such a" needs a noun: such a cold day.

@ prep-time
! The store is open [since] nine to five. | from | A start and an end take "from...to."
! I was born [in] June 3rd. | on | A month alone takes "in." A full date takes "on."
! I'll see you [in] Monday morning. | on | A day plus a part of the day takes "on."
! We met [in] last year. | (delete) | "Last," "next," and "this" take no preposition.

@ prep-place
! The bank is [among] the school and the park. | between | "Between" is for two clear things. "Among" is for a group.
! We drove [across] a long tunnel. | through | "Through" is for something you go inside.
! Our office is [in] the third floor. | on | Floors take "on."
! She sat next [of] me. | to | It's always "next to."
! I'm [in] work until six. | at | At work, at school, and at home are set phrases.
! He got [out] of the bus at Main Street. | off | You get on and off a bus, and in and out of a car.
! The mirror is [at] the wall. | on | Something touching a surface is "on" it.

@ prep-verbs
! This jacket belongs [with] my sister. | to | Something belongs to its owner.
! I agree [to] you. | with | You agree with a person.
! Who paid [the] dinner last night? | for | You pay a person or a bill, but you pay for the thing you got: "pay for dinner" or "pay for the dinner."
& Who paid for the dinner last night?

@ verb-prep-more
! She asked [a] refund. | for a | You ask for the thing you want.
! Do you believe [on] ghosts? | in | It's "believe in."
! I haven't heard [of] my brother in weeks. | from | "Hear from" means getting a message or call. "Hear of" means knowing someone exists.
! The noise prevented me [to sleep]. | from sleeping | Prevent or stop someone from + -ing.
! Thank you [about] your help. | for | You thank someone for something.
! Concentrate [in] your work. | on | It's "concentrate on" and "focus on."
! The team consists [in] five people. | of | It's "consist of."
! We entered [to] the building. | (delete) | "Enter" takes its object directly.
! She's going to marry [with] him. | (delete) | "Marry" takes its object directly.
! Answer [to] the question. | (delete) | "Answer" takes its object directly.
! Congratulations [for] your new job! | on | It's "congratulations on."

@ noun-adj-prep
! I'm worried [for] the test tomorrow. | about | It's "worried about" something.
! We're excited [for go] to Miami. | about going | It's "excited about" plus -ing.
! The room was full [with] people. | of | It's "full of."
! Vegetables are good [to] you. | for | Something healthy is "good for you."
! There's no easy solution [of] this problem. | to | It's "a solution to" and "an answer to."
! The storm caused a lot of damage [of] the roof. | to | It's "damage to."
! She has a good relationship [at] her boss. | with | It's "a relationship with" someone.
! I'm sorry [of] the noise last night. | about | It's "sorry about" a thing, or "sorry for" something you did. With "the noise," "sorry about" is the usual phrase.
& I'm sorry for the noise last night.

@ connectors
! He speaks both English [or] Spanish. | and | "Both" goes with "and."
! You can either stay [and] go. | or | "Either" goes with "or."
! She's not only smart [and] also funny. | but | It's "not only...but also."
! Text me as soon [that] you get there. | as | It's "as soon as."
! [Since that] you're here, let's eat. | Since | "Since" can mean because, and it takes no "that."

@ structure
! [How] a great idea! | What | "What" goes with a noun, and "how" goes with an adjective: "How nice!"
! He suggested that she [goes] home. | go | After suggest, recommend, and insist, careful American English uses the basic verb.
! I think [is] a good idea. | it's | Every part of the sentence needs its own subject.
! [Is not] possible to park here. | It's not | English needs a subject, even an empty one like "it."

@ punctuation
? Which one is right?
+ I was tired; I went home anyway. | A semicolon can join two related sentences.
- I was tired, I went home anyway. | . | A comma alone can't join two full sentences.
- I was tired; and went home anyway. | . | After a semicolon, you need a full sentence.
? Which one is right?
+ I'm not sure where she is. | It's a statement, so it ends with a period.
- I'm not sure where she is? | . | The sentence only mentions a question. It doesn't ask one.
- I'm not sure, where she is. | . | No comma goes here.
? Which one is right?
+ When I got home, I made dinner. | Put a comma after an opening clause.
- When I got home I, made dinner. | . | The comma goes after the clause, not after the subject.
- When I got home. I made dinner. | . | "When I got home" can't be a sentence by itself.
? Which one is right?
+ I need eggs, milk, and bread. | Separate the items in a list with commas.
- I need, eggs, milk, and bread. | . | No comma goes between a verb and its object.
- I need eggs milk and bread. | . | A list of three or more needs commas.

@ confusing-words
! The weather really [effects] my mood. | affects | "Affect" is usually the verb, and "effect" is usually the noun.
! Everyone came [accept] Tom. | except | "Except" means not including. "Accept" means to say yes to something.
! I'm going to [lay] down for a while. | lie | You lie down. You lay something down.
! Gas prices [raised] again last week. | rose | Things rise by themselves. You raise something.
! Can you [learn] me how to swim? | teach | The teacher teaches, and the student learns.
! Please [remember] me to call her. | remind | You remember by yourself. Someone else reminds you.
! We [won] the other team. | beat | You win a game, and you beat an opponent.
! We stayed home and [looked] a movie. | watched | You watch a movie, look at a picture, and see something by chance.
! I need your [advise] on this. | advice | "Advice" is the noun, and "advise" is the verb.
! I want to come [to]. | too | "Too" means also.
! We had a really [funny] time dancing. | fun | "Fun" means enjoyable. "Funny" makes you laugh, or means strange.
! We took a short [travel] to Boston. | trip | "Travel" is mostly a verb or a general idea. One journey is "a trip."
! She found a new [work] downtown. | job | "Work" is uncountable. One position is "a job."
! I [listened] a strange noise last night. | heard | You hear by accident. You listen on purpose, and "listen" needs "to."

@ phrasal
! My grandma looks [us after] on weekends. | after us | Some phrasal verbs can't be split: look after us, run into him.
! I can't put up [of] this noise. | with | "Put up with" means to tolerate.
! We ended up [to stay] home. | staying | "End up" takes -ing.
! Do you get along [to] your neighbors? | with | "Get along with" means to have a good relationship.
! It took me weeks to get [up] that cold. | over | "Get over" means to recover from.

@ like-as
! She talks as if she [know] everything. | knows | The verb still has to match "she."

@ conditions-more
! You can go provided [of] you finish your work. | that | "Provided that" or just "provided" means "only if."
& You can go provided you finish your work.

@ past-of-have-perfect
! I've [yet] eaten, thanks. | already | In a positive sentence, use "already." "Yet" goes in questions and negatives.

@ prep-ing
! I look forward to [meet] you. | meeting | This "to" is a preposition, so use -ing.
! I can't help [to laugh]. | laughing | "Can't help" takes -ing.

@ all-both
! All of [student] passed the test. | the students | "All of" needs "the" or "my" plus a plural noun. "All students" also works.
& All of my students passed the test.
& All students passed the test.
! Neither of them [speak] French. | speaks | In careful English, "neither of them" is singular.

# numbers | Nouns and articles | Numbers, dates, and amounts | Hundred, thousand, and million take no -s after a number: two hundred. Without a number, they do: hundreds of people. Dates and floors use first, second, third.
! It costs five [hundreds] dollars. | hundred | After a number, there's no -s: five hundred, three million.
! [Hundred] of people showed up. | Hundreds | With no number in front, use the plural plus "of": hundreds of people.
! It's my [three] time here. | third | For order, use first, second, third.
! She's in the [five] grade. | fifth | Position in an order takes an ordinal number.
! He ran [one and half] miles. | one and a half | It's always "one and a half."
! Two miles [be] too far to walk in this heat. | is | A distance counts as one amount, so it's singular.
! I bought a dozen [of] eggs. | (delete) | "Dozen" goes straight before the noun: a dozen eggs.
? How do you say 3:15?
+ It's a quarter after three. | Americans say "a quarter after," "a quarter past," or just "three fifteen."
- It's three and quarter. | t | Time uses "after" or "past," not "and."
- It's three hours fifteen. | t | "Hours" measures how long something takes, not the clock time.

# inversion | Building sentences | Emphasis and flipped word order | Add do, does, or did for emphasis: I do like it. Use "It was...who" or "What I need is" to highlight one part. After a negative opener like "never," flip the subject and the helper.
! I do [likes] your idea, really. | like | "Do" for emphasis takes the basic verb.
! He did [called] me, I promise. | call | After "did," the verb is always basic.
! It was Ana [which] called you. | who | To highlight a person, use "It was...who" or "that."
& It was Ana that called you.
! What I need [are] a nap. | is | The highlight is one thing, so it's "what I need is."
! Never [I have] seen anything like it. | have I | After a negative opener, flip the subject and helper. It's dramatic, so save it for writing and speeches.
! Not only [she sings], but she also dances. | does she sing | A sentence opening with "not only" flips too, and it needs "does."
! Here [come] the bus! | comes | "The bus" is the subject, and it's singular.

# whoever | Pronouns | Whoever, whatever, one, and you | Whatever = anything that. Whoever = any person who. Use "one" to avoid repeating a noun and "you" for people in general.
! [Who] wants to come is welcome. | Whoever | "Whoever" means any person who.
! You can order [what ever thing] you want. | whatever | "Whatever" means anything that, and it's one word.
! Call me [when ever time] you need help. | whenever | "Whenever" means at any time.
! I don't have a pen. Do you have [it]? | one | "It" would mean one specific pen. For any pen, use "one."
! No matter [that] you say, I'm going. | what | It's "no matter what," "no matter who," or "no matter how."

# commands | Building sentences | Commands, let's, and suggestions | Commands start with the basic verb and have no subject. Use don't for negatives, and let's for "you and me."
! [To open] the window, please. | Open | A command is just the basic verb.
! [You no touch] that! | Don't touch | A negative command is "don't" plus the verb.
! Let's [going] to the beach. | go | "Let's" takes the basic verb.
! Let's [don't] talk about it. | not | The negative is "let's not."
! How about [go] out for dinner? | going | "How about" takes -ing.
! Why [we don't] take a quick break? | don't we | "Why don't we" makes a friendly suggestion.
! [Not be] late tomorrow! | Don't be | Even "be" takes "don't" in a command.
`);
window.BANK.push(String.raw`
@ auxiliaries
! He likes it, and so [am] I. | do | "Likes" is a regular verb, so the helper is "do."
! I'm tired, and so [does] he. | is | Match the first verb. "I'm" is a form of "be," so it's "is."
! She can't swim, and neither [do] I. | can | Match the helper: can't, so "neither can I."
! I don't have a car, but my brother [is]. | does | The helper for "have" here is "do," so it's "my brother does."

@ contractions
! [Im] running late this morning. | I'm | The apostrophe marks the missing a in "I am."
! That [isnt] my car over there. | isn't | The apostrophe marks the missing o in "is not."
! Hurry up, [were] going to be late! | we're | "We're" means "we are." "Were" is the past of "are."
! She [willn't] be here until noon. | won't | "Will not" shortens to "won't."
`);
