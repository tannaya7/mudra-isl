/* ============================================================
   Mudra — Learn Indian Sign Language
   Data compiled from official / verified sources:
   - indiansignlanguage.org (ISL Dictionary Portal, RKMVERI Coimbatore)
   - islrtc.nic.in (Indian Sign Language Research & Training Centre, Govt of India)
   Every "slug" below was verified against the live dictionary's own
   index (3000+ entries) fetched directly from indiansignlanguage.org.
   Where a slug is null, that exact word is not yet in the source
   dictionary — we say so honestly instead of guessing or faking media.
   ============================================================ */

const ISL_BASE = "https://indiansignlanguage.org/";
const ISLRTC_URL = "https://islrtc.nic.in/";
const YT_EMBED = "https://www.youtube.com/embed/";
const YT_WATCH = "https://www.youtube.com/watch?v=";

/* A handful of entries where we independently confirmed the exact
   YouTube video ID by rendering the live page (not guessed). Used for
   the homepage "Sign of the Day" widget and as real embedded examples. */
const VERIFIED_VIDEOS = {
  "water": "vWkwy9ebsQg",
  "mother-1": "YwR00ZeFcQY",
  "father": "Gm2HCSz7Jqg",
  "sister": "q4UZa51yFUA",
  "brother": "rOcFkQzLhLQ",
  "grandmother": "vFgAnpNlRF0",
  "grandfather": "Fep0HNXm84k",
  "son": "tS7NrrYnx_E",
  "double-handed": "VlqddxqAYQo" /* the ISL manual alphabet reference video */
};

/* ---------------- Alphabet ---------------- */
/* ISL fingerspelling is demonstrated as one continuous two-handed
   reference video on the source site (there is no separate page per
   letter). We embed that real video once and reference it from
   every letter tile. */
const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((letter) => ({
  letter,
  pageUrl: ISL_BASE + "double-handed/",
  videoId: VERIFIED_VIDEOS["double-handed"]
}));
const ALPHABET_SOURCE = {
  title: "ISL Manual Alphabet (Double Handed)",
  pageUrl: ISL_BASE + "double-handed/",
  videoId: VERIFIED_VIDEOS["double-handed"]
};

/* ---------------- Numbers ---------------- */
const NUMBER_LIST = ["0","1","2","3","4","5","6","7","8","9","10","20","30","40","50","60","70","80","90","100"];
const NUMBERS = NUMBER_LIST.map((n) => ({
  number: n,
  pageUrl: ISL_BASE + "numbers/"
}));
const NUMBERS_SOURCE = {
  title: "Numbers in Indian Sign Language",
  pageUrl: ISL_BASE + "numbers/"
};

/* ---------------- Vocabulary ---------------- */
/* Each entry: { word, slug, videoId?, note?, components? }
   slug === null  -> not found in the source dictionary (shown honestly)
   components     -> for compound greetings signed as two separate words */
const VOCABULARY = {
  "Greetings & Basics": [
    { word: "Hello", slug: null },
    { word: "Good Morning", slug: null, components: [
        { label: "Good", slug: "good-1" }, { label: "Morning", slug: "morning-1" } ] },
    { word: "Good Night", slug: null, components: [
        { label: "Good", slug: "good-1" }, { label: "Night", slug: "night-1" } ] },
    { word: "Thank You", slug: "thank-you-2" },
    { word: "Sorry", slug: "sorry" },
    { word: "Please", slug: null },
    { word: "Yes", slug: null },
    { word: "No", slug: null },
    { word: "Welcome", slug: "welcome" },
    { word: "Goodbye", slug: null }
  ],
  "Family": [
    { word: "Mother", slug: "mother-1", videoId: VERIFIED_VIDEOS["mother-1"] },
    { word: "Father", slug: "father", videoId: VERIFIED_VIDEOS["father"] },
    { word: "Sister", slug: "sister", videoId: VERIFIED_VIDEOS["sister"] },
    { word: "Brother", slug: "brother", videoId: VERIFIED_VIDEOS["brother"] },
    { word: "Grandmother", slug: "grandmother", videoId: VERIFIED_VIDEOS["grandmother"] },
    { word: "Grandfather", slug: "grandfather", videoId: VERIFIED_VIDEOS["grandfather"] },
    { word: "Son", slug: "son", videoId: VERIFIED_VIDEOS["son"] },
    { word: "Daughter", slug: "daughter" },
    { word: "Friend", slug: "friend" },
    { word: "Family", slug: "family" }
  ],
  "Question Words": [
    { word: "What", slug: "what" },
    { word: "Where", slug: "where-2" },
    { word: "When", slug: "when" },
    { word: "Why", slug: "why" },
    { word: "Who", slug: "who" },
    { word: "How", slug: "how" },
    { word: "Which", slug: "which" }
  ],
  "Emotions": [
    { word: "Happy", slug: "happy" },
    { word: "Sad", slug: "sad" },
    { word: "Angry", slug: "angry-1" },
    { word: "Scared", slug: "fear", note: "Shown in the dictionary as “Fear”." },
    { word: "Tired", slug: "tired" },
    { word: "Excited", slug: null },
    { word: "Love", slug: "love" },
    { word: "Worried", slug: null }
  ],
  "Food & Drink": [
    { word: "Water", slug: "water", videoId: VERIFIED_VIDEOS["water"] },
    { word: "Food", slug: "food" },
    { word: "Rice", slug: "rice-1" },
    { word: "Milk", slug: "milk" },
    { word: "Tea", slug: "tea" },
    { word: "Fruit", slug: "fruits", note: "Shown in the dictionary as “Fruits”." },
    { word: "Vegetable", slug: "vegetables", note: "Shown in the dictionary as “Vegetables”." },
    { word: "Hungry", slug: "hungry" },
    { word: "Thirsty", slug: "thirsty" },
    { word: "Eat", slug: "eat" },
    { word: "Drink", slug: "drink" }
  ],
  "Colors": [
    { word: "Red", slug: "red" },
    { word: "Blue", slug: "blue-2" },
    { word: "Green", slug: "green-2" },
    { word: "Yellow", slug: "yellow" },
    { word: "Black", slug: "black" },
    { word: "White", slug: "white-2" },
    { word: "Orange", slug: "orange-3" },
    { word: "Pink", slug: "pink" },
    { word: "Purple", slug: "violet", note: "Shown in the dictionary as “Violet”." },
    { word: "Brown", slug: "brown" }
  ],
  "Time": [
    { word: "Today", slug: "today" },
    { word: "Tomorrow", slug: "tomorrow" },
    { word: "Yesterday", slug: "yesterday" },
    { word: "Morning", slug: "morning-1" },
    { word: "Afternoon", slug: "afternoon" },
    { word: "Evening", slug: "evening-1" },
    { word: "Night", slug: "night-1" },
    { word: "Now", slug: "now" },
    { word: "Later", slug: null },
    { word: "Week", slug: "week-1" },
    { word: "Month", slug: "month-3" },
    { word: "Year", slug: "year" }
  ],
  "Days of the Week": [
    { word: "Sunday", slug: "sunday-1" },
    { word: "Monday", slug: "monday-1" },
    { word: "Tuesday", slug: "tuesday-1" },
    { word: "Wednesday", slug: "wednesday-1" },
    { word: "Thursday", slug: "thursday-1" },
    { word: "Friday", slug: "friday-1" },
    { word: "Saturday", slug: "saturday-1" }
  ],
  "Places": [
    { word: "Home", slug: "home" },
    { word: "School", slug: "school" },
    { word: "Hospital", slug: "hospital" },
    { word: "Market", slug: "market" },
    { word: "Bus Stop", slug: null },
    { word: "Station", slug: "railway-station", note: "Shown in the dictionary as “Railway Station”." },
    { word: "Bathroom", slug: "bathroom" },
    { word: "Shop", slug: "shop-1" },
    { word: "Temple", slug: "temple" },
    { word: "Church", slug: "church" },
    { word: "Mosque", slug: "mosque" }
  ],
  "People": [
    { word: "Boy", slug: "boy" },
    { word: "Girl", slug: "girl" },
    { word: "Man", slug: "man" },
    { word: "Woman", slug: "woman" },
    { word: "Child", slug: "children", note: "Shown in the dictionary as “Children”." },
    { word: "Teacher", slug: "teacher" },
    { word: "Doctor", slug: "doctor" },
    { word: "Police", slug: "police-1" },
    { word: "Friend", slug: "friend" },
    { word: "Neighbor", slug: "neighbour", note: "Shown in the dictionary as “Neighbour”." }
  ],
  "Body Parts": [
    { word: "Head", slug: "head" },
    { word: "Eye", slug: "eye" },
    { word: "Ear", slug: null },
    { word: "Nose", slug: "nose" },
    { word: "Mouth", slug: "mouth" },
    { word: "Hand", slug: "hand" },
    { word: "Leg", slug: "leg" },
    { word: "Stomach", slug: null }
  ],
  "Common Verbs": [
    { word: "Go", slug: "go" },
    { word: "Come", slug: "come" },
    { word: "Eat", slug: "eat" },
    { word: "Drink", slug: "drink" },
    { word: "Sleep", slug: "sleep" },
    { word: "Walk", slug: "walk" },
    { word: "Run", slug: "run-2" },
    { word: "Help", slug: "help-2" },
    { word: "Give", slug: "give" },
    { word: "Take", slug: "take" },
    { word: "Understand", slug: "understand-1" },
    { word: "Learn", slug: "learn-1" },
    { word: "Speak", slug: "talk", note: "Shown in the dictionary as “Talk”." },
    { word: "Listen", slug: "hear-listen", note: "Shown in the dictionary as “Hear-Listen”." },
    { word: "See", slug: "see" },
    { word: "Want", slug: "want-1" },
    { word: "Need", slug: "need-1" },
    { word: "Like", slug: "like" },
    { word: "Work", slug: "work" },
    { word: "Stop", slug: "stop" },
    { word: "Wait", slug: "wait-1" }
  ]
};

/* ---------------- Phrases ---------------- */
/* Real ISL sentences are built by signing a sequence of individual
   signs in ISL grammar, not one clip per sentence. So each phrase
   card shows the English phrase and links out to any of its key
   words that exist in the dictionary above. */
const PHRASES = {
  "Meeting Someone": [
    { text: "Hello, how are you?", links: [{ label: "How", slug: "how" }] },
    { text: "What is your name?", links: [{ label: "What", slug: "what" }] },
    { text: "My name is ___", links: [] },
    { text: "Nice to meet you", links: [] },
    { text: "Where are you from?", links: [{ label: "Where", slug: "where-2" }] }
  ],
  "Asking for Help": [
    { text: "Can you help me?", links: [{ label: "Help", slug: "help-2" }] },
    { text: "I need help", links: [{ label: "Need", slug: "need-1" }, { label: "Help", slug: "help-2" }] },
    { text: "I don't understand", links: [{ label: "Understand", slug: "understand-1" }] },
    { text: "Please repeat", links: [] },
    { text: "Where is the bathroom?", links: [{ label: "Where", slug: "where-2" }, { label: "Bathroom", slug: "bathroom" }] },
    { text: "How much does this cost?", links: [{ label: "How", slug: "how" }] },
    { text: "Where is the bus stop / station?", links: [{ label: "Where", slug: "where-2" }, { label: "Station", slug: "railway-station" }] }
  ],
  "Emergency": [
    { text: "Call the doctor", links: [{ label: "Doctor", slug: "doctor" }] },
    { text: "I need a hospital", links: [{ label: "Need", slug: "need-1" }, { label: "Hospital", slug: "hospital" }] },
    { text: "Call the police", links: [{ label: "Police", slug: "police-1" }] },
    { text: "Help me, please", links: [{ label: "Help", slug: "help-2" }] },
    { text: "I am hurt", links: [] },
    { text: "Emergency!", links: [] }
  ],
  "Polite Exchanges": [
    { text: "Thank you very much", links: [{ label: "Thank You", slug: "thank-you-2" }] },
    { text: "I'm sorry", links: [{ label: "Sorry", slug: "sorry" }] },
    { text: "Excuse me", links: [] },
    { text: "You're welcome", links: [{ label: "Welcome", slug: "welcome" }] },
    { text: "See you later", links: [{ label: "See", slug: "see" }] }
  ],
  "Everyday Conversation": [
    { text: "I am fine", links: [] },
    { text: "I am hungry / thirsty", links: [{ label: "Hungry", slug: "hungry" }, { label: "Thirsty", slug: "thirsty" }] },
    { text: "I am tired", links: [{ label: "Tired", slug: "tired" }] },
    { text: "What time is it?", links: [{ label: "What", slug: "what" }] },
    { text: "I don't know", links: [] },
    { text: "Wait a moment", links: [{ label: "Wait", slug: "wait-1" }] },
    { text: "Let's go", links: [{ label: "Go", slug: "go" }] }
  ]
};

/* ---------------- Awareness: Myths vs Facts ---------------- */
const MYTHS_FACTS = [
  {
    myth: "Sign language is universal — Deaf people everywhere use the same signs.",
    fact: "There are over 300 distinct sign languages around the world. Indian Sign Language (ISL), American Sign Language (ASL) and British Sign Language (BSL) are all different, with their own grammar and vocabulary — just like spoken languages."
  },
  {
    myth: "Sign language is just spoken English/Hindi acted out with hands.",
    fact: "ISL has its own grammar, word order and sentence structure, entirely independent of any spoken language. It is a full, natural language — not a coded version of English or Hindi."
  },
  {
    myth: "ISL fingerspelling uses one hand, like in ASL.",
    fact: "ISL fingerspelling is two-handed. Many letters are formed using both hands together, which is one of the clearest visual differences between ISL and ASL."
  },
  {
    myth: "All deaf people can read lips easily.",
    fact: "Lip-reading is difficult and unreliable — even skilled lip-readers typically catch only 30–40% of spoken words this way, since many sounds look identical on the lips."
  },
  {
    myth: "Sign language is only for people who are completely deaf.",
    fact: "Sign language is used by Deaf people, hard-of-hearing people, DeafBlind people, some people with speech or motor disabilities, and hearing family members, interpreters and CODAs (children of Deaf adults)."
  },
  {
    myth: "Learning sign language is only useful if you know a deaf person.",
    fact: "Basic signs help in everyday situations — hospitals, shops, public transport, emergencies — and signal genuine effort toward inclusion, even with just a handful of words."
  },
  {
    myth: "Deaf people can't enjoy music, movies or phone calls.",
    fact: "Many Deaf people enjoy music through rhythm and vibration, watch movies with captions or interpreters, and use video relay services (VRS) and text/video calls to communicate."
  }
];

/* ---------------- Etiquette tips ---------------- */
const ETIQUETTE_TIPS = [
  "Face the person and keep your face visible — expressions are part of the grammar of sign language.",
  "Maintain natural eye contact; looking away can feel like you've stopped listening.",
  "To get someone's attention, gently tap their shoulder, wave in their line of sight, or lightly flick the lights.",
  "Keep your hands and face well lit and unobstructed — don't cover your mouth while signing.",
  "It's okay to use gestures, writing, or a translation app if you don't know a sign — communication matters more than perfection.",
  "Don't shout — raising your voice doesn't help someone who is signing or lip-reading.",
  "Let the Deaf person finish signing before responding, just as you would with speech.",
  "If a Deaf person is using an interpreter, speak directly to them — not to the interpreter.",
  "Be patient and open to repeating or rephrasing — it's a normal part of cross-language conversation.",
  "Learning even a few signs (hello, thank you, sorry) shows real respect and effort."
];

/* ---------------- Did-you-know strip (homepage) ---------------- */
const DID_YOU_KNOW = [
  "Indian Sign Language (ISL) is used by an estimated several million Deaf and hard-of-hearing people across India.",
  "ISL is not derived from English or Hindi — it is a distinct, natural visual-gestural language with its own grammar.",
  "Unlike ASL's one-handed alphabet, ISL fingerspelling is two-handed for most letters.",
  "There are over 300 sign languages used around the world today — sign language is not universal.",
  "The Indian Sign Language Research and Training Centre (ISLRTC) was established by the Government of India in 2015 to standardise and promote ISL.",
  "Facial expressions and body posture in ISL aren't just emotion — they're grammatical, changing the meaning of a sentence."
];
