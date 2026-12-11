/**
 * The 33 Mkhedruli letters.
 * `strokes` are editable reference paths in a 0–100 box (y grows downward), in the
 * order a learner should draw them. They are a teaching model for the tracing
 * checker — not a certified handwriting-recognition dataset — and can be replaced
 * by a reviewer without touching any component.
 */
export const LETTERS = [
  { id: "ა", name: "ან", translit: "a", hint: "like a in father", word: "ამბავი", wordEn: "story", s: [[[52, 26], [40, 24], [30, 33], [26, 47], [29, 62], [38, 72], [50, 76], [59, 69], [61, 56], [57, 45], [51, 38]], [[58, 42], [60, 63], [67, 79], [75, 84]]] },
  { id: "ბ", name: "ბან", translit: "b", hint: "like b in book", word: "ბავშვი", wordEn: "child", s: [[[30, 22], [30, 80]], [[30, 40], [44, 33], [57, 40], [61, 55], [54, 69], [40, 71], [30, 66]]] },
  { id: "გ", name: "გან", translit: "g", hint: "like g in good", word: "გული", wordEn: "heart", s: [[[64, 28], [50, 22], [36, 29], [30, 43], [32, 59], [43, 68], [56, 67], [62, 58]], [[62, 30], [60, 56], [62, 76], [69, 85]]] },
  { id: "დ", name: "დონ", translit: "d", hint: "like d in door", word: "დედა", wordEn: "mother", s: [[[30, 24], [42, 24], [42, 80]], [[42, 40], [56, 35], [65, 47], [63, 64], [50, 72], [42, 66]]] },
  { id: "ე", name: "ენ", translit: "e", hint: "like e in bed", word: "ენა", wordEn: "language", s: [[[62, 27], [46, 25], [34, 34], [30, 49], [36, 63], [50, 69], [62, 62]], [[37, 48], [58, 48]]] },
  { id: "ვ", name: "ვინ", translit: "v", hint: "like v in vase", word: "ვაზა", wordEn: "vase", s: [[[28, 26], [33, 45], [43, 61], [53, 71], [63, 65], [66, 50]]] },
  { id: "ზ", name: "ზენ", translit: "z", hint: "like z in zoo", word: "ზღვა", wordEn: "sea", s: [[[30, 30], [50, 23], [61, 33], [43, 50], [34, 58], [44, 72], [62, 70]]] },
  { id: "თ", name: "თან", translit: "t", hint: "like t in top", word: "თვალი", wordEn: "eye", s: [[[30, 31], [50, 24], [66, 33], [68, 51], [59, 67], [43, 70], [32, 60], [30, 44], [38, 34]], [[50, 34], [50, 74]]] },
  { id: "ი", name: "ინ", translit: "i", hint: "like ee in see", word: "იმედი", wordEn: "hope", s: [[[41, 26], [41, 74], [59, 74]], [[41, 26], [50, 23], [54, 30]]] },
  { id: "კ", name: "კან", translit: "k'", hint: "ejective k — sharp, no puff of air", word: "კატა", wordEn: "cat", s: [[[30, 24], [30, 80]], [[30, 45], [46, 34], [58, 41], [56, 55], [42, 59]], [[42, 59], [61, 74]]] },
  { id: "ლ", name: "ლას", translit: "l", hint: "like l in lamp", word: "ლომი", wordEn: "lion", s: [[[54, 26], [42, 24], [32, 34], [30, 50], [38, 64], [52, 68], [60, 60]], [[44, 60], [46, 80], [54, 88], [62, 86]]] },
  { id: "მ", name: "მან", translit: "m", hint: "like m in moon", word: "მთა", wordEn: "mountain", s: [[[28, 74], [30, 46], [40, 32], [54, 32], [60, 44], [60, 62], [56, 74]]] },
  { id: "ნ", name: "ნარ", translit: "n", hint: "like n in nose", word: "ნათურა", wordEn: "lamp", s: [[[30, 70], [30, 34], [46, 28], [58, 38], [58, 70]], [[58, 50], [44, 50]]] },
  { id: "ო", name: "ონ", translit: "o", hint: "like o in more", word: "ოჯახი", wordEn: "family", s: [[[50, 26], [36, 32], [30, 48], [34, 64], [48, 72], [60, 64], [64, 48], [58, 32], [50, 26]]] },
  { id: "პ", name: "პარ", translit: "p'", hint: "ejective p — this stroke starts at the bottom", word: "პური", wordEn: "bread", s: [[[30, 86], [30, 50]], [[30, 50], [34, 34], [48, 26], [60, 34], [62, 50], [56, 64], [42, 66], [32, 60]]] },
  { id: "ჟ", name: "ჟარ", translit: "zh", hint: "like s in measure", word: "ჟურნალი", wordEn: "magazine", s: [[[50, 30], [50, 70]], [[30, 38], [50, 50], [70, 38]], [[30, 66], [50, 54], [70, 66]]] },
  { id: "რ", name: "რაე", translit: "r", hint: "a light tapped r", word: "რძე", wordEn: "milk", s: [[[32, 70], [32, 34], [46, 26], [58, 34], [60, 48], [52, 58], [40, 58]]] },
  { id: "ს", name: "სან", translit: "s", hint: "like s in sun", word: "სახლი", wordEn: "house", s: [[[60, 30], [44, 26], [32, 36], [34, 52], [48, 58], [60, 66], [56, 76], [40, 76], [30, 70]]] },
  { id: "ტ", name: "ტარ", translit: "t'", hint: "ejective t", word: "ტყე", wordEn: "forest", s: [[[30, 30], [50, 24], [64, 32], [64, 48], [54, 58], [40, 58]], [[46, 58], [46, 84]]] },
  { id: "უ", name: "უნ", translit: "u", hint: "like oo in food", word: "უნივერსიტეტი", wordEn: "university", s: [[[30, 30], [30, 58], [38, 70], [52, 70], [58, 58], [58, 30]]] },
  { id: "ფ", name: "ფარ", translit: "p", hint: "like p in park, with a puff of air", word: "ფული", wordEn: "money", s: [[[50, 24], [50, 84]], [[50, 36], [36, 42], [30, 56], [38, 70], [52, 72], [60, 62]]] },
  { id: "ქ", name: "ქან", translit: "k", hint: "like k in kite, with a puff of air", word: "ქალი", wordEn: "woman", s: [[[32, 26], [32, 80]], [[32, 50], [50, 34], [62, 42], [58, 56], [40, 60]]] },
  { id: "ღ", name: "ღან", translit: "gh", hint: "a soft throaty g", word: "ღამე", wordEn: "night", s: [[[56, 28], [42, 26], [32, 38], [32, 54], [42, 64], [54, 60], [56, 46]], [[46, 62], [48, 82], [58, 88]]] },
  { id: "ყ", name: "ყარ", translit: "q'", hint: "deep ejective from the throat", word: "ყვავილი", wordEn: "flower", s: [[[32, 30], [46, 24], [58, 32], [58, 48], [46, 58], [34, 52]], [[46, 58], [48, 84]]] },
  { id: "შ", name: "შინ", translit: "sh", hint: "like sh in shop", word: "შვილი", wordEn: "child", s: [[[28, 30], [32, 60], [42, 72], [50, 60], [58, 72], [66, 60], [68, 30]]] },
  { id: "ჩ", name: "ჩინ", translit: "ch", hint: "like ch in church", word: "ჩაი", wordEn: "tea", s: [[[30, 30], [50, 24], [62, 34], [62, 52], [50, 62], [36, 58]], [[50, 62], [52, 84]]] },
  { id: "ც", name: "ცან", translit: "ts", hint: "like ts in cats", word: "ცა", wordEn: "sky", s: [[[60, 28], [44, 24], [32, 34], [30, 50], [38, 62], [52, 64]], [[56, 64], [58, 84]]] },
  { id: "ძ", name: "ძილ", translit: "dz", hint: "like ds in pads", word: "ძაღლი", wordEn: "dog", s: [[[30, 26], [30, 60], [40, 70], [54, 68], [58, 56]], [[52, 56], [54, 84]]] },
  { id: "წ", name: "წილ", translit: "ts'", hint: "ejective ts", word: "წიგნი", wordEn: "book", s: [[[62, 30], [46, 24], [34, 34], [30, 50], [38, 64], [54, 66], [60, 56]], [[52, 66], [56, 86]]] },
  { id: "ჭ", name: "ჭარ", translit: "ch'", hint: "ejective ch", word: "ჭიქა", wordEn: "glass", s: [[[56, 26], [40, 26], [30, 40], [32, 58], [44, 68], [56, 62]], [[50, 66], [52, 88]]] },
  { id: "ხ", name: "ხან", translit: "kh", hint: "like ch in loch", word: "ხე", wordEn: "tree", s: [[[30, 32], [50, 24], [66, 34], [64, 52], [50, 60], [34, 54]], [[50, 60], [56, 82]]] },
  { id: "ჯ", name: "ჯან", translit: "j", hint: "like j in jam", word: "ჯგუფი", wordEn: "group", s: [[[30, 34], [30, 62], [40, 74], [54, 74], [60, 62], [60, 34]], [[60, 50], [44, 50]]] },
  { id: "ჰ", name: "ჰაე", translit: "h", hint: "like h in hello", word: "ჰაერი", wordEn: "air", s: [[[30, 30], [30, 70]], [[30, 40], [46, 34], [58, 44], [56, 64], [40, 70]]] },
];

export const LETTER_GROUPS = [
  {
    id: "g1",
    title: "Vowels first",
    ka: "ხმოვნები",
    letters: ["ა", "ე", "ი", "ო", "უ"],
    blurb: "Five vowels that sound almost exactly as they look. Learn these and you can already read half of every sign in Tbilisi.",
  },
  {
    id: "g2",
    title: "Easy consonants",
    ka: "მარტივი თანხმოვნები",
    letters: ["ბ", "გ", "დ", "ვ", "ზ", "თ"],
    blurb: "Sounds that exist in English too — the shapes are the only new thing here.",
  },
  {
    id: "g3",
    title: "The round family",
    ka: "მრგვალი ასოები",
    letters: ["კ", "ლ", "მ", "ნ", "პ", "ჟ", "რ"],
    blurb: "Curves and loops, plus your first ejectives: კ and პ have no English equivalent.",
  },
  {
    id: "g4",
    title: "Sibilants & throat sounds",
    ka: "სისინა და ხახის ბგერები",
    letters: ["ს", "ტ", "ფ", "ქ", "ღ", "ყ"],
    blurb: "ღ and ყ are made deep in the throat — the sounds learners remember longest.",
  },
  {
    id: "g5",
    title: "The hush family",
    ka: "შიშინა ბგერები",
    letters: ["შ", "ჩ", "ც", "ძ", "წ", "ჭ"],
    blurb: "Six sounds that English writes with two or three letters each. Hear the difference, then write it.",
  },
  {
    id: "g6",
    title: "The last three",
    ka: "ბოლო სამი",
    letters: ["ხ", "ჯ", "ჰ"],
    blurb: "ხ (kh), ჯ (j) and ჰ (h). You now know all 33 letters.",
  },
];

export const lettersById = Object.fromEntries(LETTERS.map((l) => [l.id, l]));

export function groupOf(letterId) {
  return LETTER_GROUPS.find((g) => g.letters.includes(letterId));
}