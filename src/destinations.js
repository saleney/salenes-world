
// This is Salene's World destination database.
// To add a place, copy one entry and give it a unique id, globe coordinates,
// and either an existing game id or a comingSoon message.
// `game` values match the ids of the activity panels in index.html.
export const destinations = [
  { id: 'heart', kicker: 'YOU FOUND A TINY WONDER', title: 'The Body Cabinet', copy: 'Your body is busy doing astonishing things, even while you are reading this sentence.', game: 'heart-game', lat: 5, lon: -166, tag: 'tiny wonders' },
  { id: 'language', href: 'word-woods/', kicker: 'A NEW WORD IS WAGGING ITS TAIL', title: 'Word Woods', copy: 'Place a word in the clearing and see what happens.', game: 'word-game', lat: 28, lon: -138, tag: 'language games' },
  { id: 'arcade', href: 'friendship-arcade/', kicker: 'THE TWO-PLAYER MACHINE IS GLOWING', title: 'The Friendship Arcade', copy: 'A tiny arcade for practicing the kind of play that says: I want to be in this with you.', game: 'arcade-game', lat: -14, lon: -110, tag: 'bring a friend' },
  { id: 'curiosity', href: 'conservatory/', kicker: 'THE GLASS IS FOGGING UP WITH QUESTIONS', title: 'The Curiosity Conservatory', copy: 'A greenhouse for following the little “wait, why?” moments that make a world larger.', game: 'curiosity-game', lat: 7, lon: -82, tag: 'follow a question somewhere' },
  { id: 'grief', kicker: 'THE GARDEN MAKES ROOM FOR EVERY SEASON', title: 'The Grief Garden', copy: 'A quiet place to remember that grief can deepen compassion without becoming the whole story.', game: 'grief-game', href: 'grief-garden/', lat: -7, lon: -54, tag: 'sit for a while' },
  { id: 'aquarium', kicker: 'A QUESTION JUST WIGGLED PAST YOUR ANKLE', title: 'The Wild Question Aquarium', copy: 'An aquarium for questions with no obvious practical purpose—and therefore plenty of room to surprise you.', game: 'aquarium-game', lat: -27, lon: -26 },
  { id: 'courage', href: 'courage-observatory/', kicker: 'THE STARS ARE NOT PROMISING IT WILL BE EASY', title: 'The Courage Observatory', copy: 'A lookout for trusting your convictions, doing things scared, and taking the next small brave step.', game: 'courage-game', lat: 35, lon: 2, tag: 'a little brave, today' },
  { id: 'ideas', kicker: 'THE AIR IS THINNER UP HERE', title: 'Mount Maybe', copy: 'Soon: a place for doing things scared, trusting your strange conviction, and letting an idea become bigger than you planned.', comingSoon: 'The trail to Mount Maybe is currently being made by someone walking it.', lat: -5, lon: 30, tag: 'brave little ideas' },
  { id: 'drafts', href: 'hall-of-scribbles/', kicker: 'SOMETHING WONDERFULLY IMPERFECT IS HAPPENING', title: 'The Hall of Scribbles', copy: 'A place to make the first try, write the clumsy line, and let a beginning be gloriously unfinished.', game: 'drafts-game', lat: -20, lon: 58, tag: 'messy is fine here' },
  { id: 'post', href: 'post-office/', kicker: 'A LETTER JUST ARRIVED FOR YOU', title: 'The Little Post Office', copy: 'A little mail for a hard day, a brave beginning, or just because.', game: 'post-game', lat: 8, lon: 86, tag: 'there’s mail for you' },
  { id: 'beauty', kicker: 'A SMALL LOVELY THING CAUGHT THE LIGHT', title: 'The Beauty Exchange', copy: 'Beauty is not extra. It is a way of staying awake to life—and a gift when we pass it along.', game: 'beauty-game', lat: -22, lon: 114, tag: 'something lovely, for you' },
  { id: 'soup', kicker: 'A POT IS GENTLY BUBBLING', title: 'The Warmth Workshop', copy: 'A place for small acts of connection. Pick an ingredient and see what it might become.', game: 'soup-game', lat: -17, lon: 142, tag: 'something warm is on' },
  { id: 'questions', kicker: 'YOU HEARD A RUSTLE IN THE LEAVES', title: 'The Question Forest', copy: 'Questions do not need to be useful to be worth following. This forest has no exit signs on purpose.', game: 'question-game', lat: -9, lon: 170, tag: 'get delightfully lost' },
  { id: 'visitor', scrollNote: ['Welcome to my world.', 'I made it for strange questions, small kindnesses and ordinary beautiful things. There’s no right way through. Go where you’re curious.'], kicker: 'THE DOOR IS OPEN. THE LIGHT IS ON.', title: 'The Visitor Center', copy: 'A small note about the person who built this world, and the things she is trying to practice inside it.', game: 'visitor-game', lat: 43, lon: 120 },
]

export const places = Object.fromEntries(destinations.map(({ id, ...place }) => [id, place]))
