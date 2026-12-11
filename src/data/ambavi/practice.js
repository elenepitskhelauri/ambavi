/** Ear trainer, dictation and real-world font challenge content. */

export const EAR_SETS = [
  {
    id: "k-k",
    pair: "კ / ქ",
    explain:
      "კ is ejective: the air is pushed out from a closed throat, sharp and without a puff. ქ is aspirated: a clear puff of air follows, like the k in “kite”.",
    words: [
      { ka: "კარი", tr: "k'ari", en: "door" },
      { ka: "ქარი", tr: "kari", en: "wind" },
    ],
    rounds: [0, 1, 0, 1],
  },
  {
    id: "p-p",
    pair: "პ / ფ",
    explain:
      "პ is ejective p — tight, explosive, no air. ფ is a plain aspirated p, close to English “p” in “park”.",
    words: [
      { ka: "პური", tr: "p'uri", en: "bread" },
      { ka: "ფური", tr: "puri", en: "cow" },
    ],
    rounds: [1, 0, 1, 0],
  },
  {
    id: "t-t",
    pair: "ტ / თ",
    explain: "ტ is ejective t. თ is a soft aspirated t, closer to English “t” but lighter.",
    words: [
      { ka: "ტყე", tr: "t'qe", en: "forest" },
      { ka: "თვე", tr: "tve", en: "month" },
    ],
    rounds: [0, 1, 1, 0],
  },
  {
    id: "ts-ts",
    pair: "წ / ც",
    explain: "წ is ejective ts — sharp, clipped. ც is aspirated ts, like “ts” in “cats”.",
    words: [
      { ka: "წიგნი", tr: "ts'igni", en: "book" },
      { ka: "ცა", tr: "tsa", en: "sky" },
    ],
    rounds: [1, 0, 0, 1],
  },
  {
    id: "ch-ch",
    pair: "ჭ / ჩ",
    explain: "ჭ is ejective ch. ჩ is the softer, aspirated ch of English “church”.",
    words: [
      { ka: "ჭიქა", tr: "ch'ika", en: "glass" },
      { ka: "ჩაი", tr: "chai", en: "tea" },
    ],
    rounds: [1, 0, 1, 0],
  },
  {
    id: "gh-kh",
    pair: "ღ / ხ",
    explain: "ღ is a voiced throat sound (like a French r). ხ is its voiceless partner, like “ch” in Scottish “loch”.",
    words: [
      { ka: "ღამე", tr: "ghame", en: "night" },
      { ka: "ხე", tr: "khe", en: "tree" },
    ],
    rounds: [0, 1, 1, 0],
  },
  {
    id: "q-k",
    pair: "ყ / კ",
    explain: "ყ is a deep ejective from the back of the throat. კ is the ejective k, made at the back of the mouth.",
    words: [
      { ka: "ყვავილი", tr: "q'vavili", en: "flower" },
      { ka: "კარი", tr: "k'ari", en: "door" },
    ],
    rounds: [1, 0, 0, 1],
  },
  {
    id: "sh-s",
    pair: "შ / ს",
    explain: "შ is “sh” as in shop. ს is a clean “s” as in sun — never a z.",
    words: [
      { ka: "შვილი", tr: "shvili", en: "child" },
      { ka: "სახლი", tr: "sakhli", en: "house" },
    ],
    rounds: [0, 1, 0, 1],
  },
];

export const DICTATION_LEVELS = [
  {
    id: "letters",
    label: "Letters",
    items: [
      { ka: "ა", tr: "a", en: "letter a" },
      { ka: "ბ", tr: "b", en: "letter b" },
      { ka: "გ", tr: "g", en: "letter g" },
      { ka: "ე", tr: "e", en: "letter e" },
      { ka: "ვ", tr: "v", en: "letter v" },
    ],
  },
  {
    id: "words",
    label: "Words",
    items: [
      { ka: "წიგნი", tr: "ts'igni", en: "book" },
      { ka: "სახლი", tr: "sakhli", en: "house" },
      { ka: "ყავა", tr: "qava", en: "coffee" },
      { ka: "მადლობა", tr: "madloba", en: "thank you" },
      { ka: "გამარჯობა", tr: "gamarjoba", en: "hello" },
    ],
  },
  {
    id: "phrases",
    label: "Short phrases",
    items: [
      { ka: "დილა მშვიდობისა", tr: "dila mshvidobisa", en: "good morning" },
      { ka: "სად არის მეტრო", tr: "sad aris met'ro", en: "where is the metro" },
      { ka: "რამდენი ღირს", tr: "ramdeni ghirs", en: "how much is it" },
      { ka: "ერთი ყავა, გთხოვ", tr: "erti qava, gthkhov", en: "one coffee, please" },
    ],
  },
  {
    id: "sentences",
    label: "Sentences",
    items: [
      { ka: "მე ვარ სტუდენტი", tr: "me var student'i", en: "I am a student" },
      { ka: "ეს არის ჩემი სახლი", tr: "es aris chemi sakhli", en: "this is my house" },
      { ka: "ის არის ექიმი", tr: "is aris ekimi", en: "he/she is a doctor" },
      { ka: "ჩვენ ვართ სტუდენტები", tr: "chven vart student'ebi", en: "we are students" },
    ],
  },
  {
    id: "passages",
    label: "Passages",
    items: [
      {
        ka: "გამარჯობა! მე მქვია ანა. მე ვარ სტუდენტი და ვცხოვრობ თბილისში.",
        tr: "gamarjoba! me mkvia Ana. me var student'i da vtskhovrob tbilisshi.",
        en: "Hello! My name is Ana. I am a student and I live in Tbilisi.",
      },
      {
        ka: "დღეს კარგი ამინდია. ჩვენ მივდივართ ბაზარში პურის საყიდლად.",
        tr: "dghes kargi amindia. chven mivdivart bazarshi puris saqidlad.",
        en: "The weather is good today. We are going to the market to buy bread.",
      },
    ],
  },
];

/** Signs rendered in CSS rather than stock photos, so they are original and reusable. */
export const FONT_SIGNS = [
  {
    id: "f1",
    place: "Street sign · Tbilisi",
    style: "plate",
    text: "რუსთაველის გამზირი",
    tr: "rustavelis gamziri",
    ask: "meaning",
    question: "What does this street sign say?",
    options: ["Rustaveli Avenue", "Freedom Square", "Station Square"],
    answer: 0,
    explain: "რუსთაველის გამზირი — Rustaveli Avenue, the main street of Tbilisi.",
  },
  {
    id: "f2",
    place: "Metro board",
    style: "metro",
    text: "თავისუფლების მოედანი",
    tr: "tavisuflebis moedani",
    ask: "meaning",
    question: "Which station is this?",
    options: ["Liberty Square", "Marjanishvili", "Avlabari"],
    answer: 0,
    explain: "თავისუფლების მოედანი — Liberty Square, on the Saburtalo line.",
  },
  {
    id: "f3",
    place: "Pharmacy window",
    style: "glow",
    text: "აფთიაქი",
    tr: "aptiaki",
    ask: "type",
    question: "Type the Georgian word you see on the window.",
    answer: "აფთიაქი",
    explain: "აფთიაქი — pharmacy. Most are open late and marked with a green cross.",
  },
  {
    id: "f4",
    place: "Bakery sign",
    style: "neon",
    text: "პური",
    tr: "puri",
    ask: "meaning",
    question: "What is sold here?",
    options: ["Bread", "Wine", "Medicine"],
    answer: 0,
    explain: "პური — bread. Georgian bread is baked in a tone (clay oven) and sold warm.",
  },
  {
    id: "f5",
    place: "Supermarket label",
    style: "label",
    text: "წყალი",
    tr: "ts'qali",
    ask: "type",
    question: "Type the Georgian word on this bottle label.",
    answer: "წყალი",
    explain: "წყალი — water. Look for it in every shop fridge.",
  },
  {
    id: "f6",
    place: "Hospital entrance",
    style: "plate",
    text: "საავადმყოფო",
    tr: "saavadmqopo",
    ask: "meaning",
    question: "What building is this?",
    options: ["Hospital", "University", "Bank"],
    answer: 0,
    explain: "საავადმყოფო — hospital.",
  },
  {
    id: "f7",
    place: "Café menu",
    style: "menu",
    text: "ყავა · ჩაი · ღვინო",
    tr: "qava · chai · ghvino",
    ask: "meaning",
    question: "Which three things are on the menu?",
    options: ["Coffee · tea · wine", "Water · bread · cheese", "Soup · salad · fish"],
    answer: 0,
    explain: "ყავა coffee, ჩაი tea, ღვინო wine.",
  },
  {
    id: "f8",
    place: "Market banner",
    style: "neon",
    text: "ბაზარი",
    tr: "bazari",
    ask: "meaning",
    question: "What is this place?",
    options: ["Market", "Metro", "Museum"],
    answer: 0,
    explain: "ბაზარი — market. The best place to practise numbers and prices.",
  },
];