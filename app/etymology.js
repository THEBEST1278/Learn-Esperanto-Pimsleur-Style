// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [Esperanto, guide, meaning of the piece on its own]
//          (guide: null, from app/lang.js at the end of this file)
//   note:  optional; the story behind it, or other words built the same way
// The keys are the words as they appear in the course, in small letters.
// Every entry should be checked by a native speaker (docs/REVIEW.md).
window.ETYMOLOGY = {
  "esperanto": { en: "Esperanto", parts: [["esper", null, "to hope"], ["ant", null, "one who is doing it"], ["o", null, "(a thing)"]], note: "The pen name of its maker, Doctor Esperanto: the doctor who hopes." },
  "saluton": { en: "hello", parts: [["salut", null, "to greet"], ["o", null, "(a thing)"], ["n", null, "(what is wished)"]], note: "Short for: I wish you a greeting." },
  "dankon": { en: "thank you", parts: [["dank", null, "to thank"], ["o", null, "(a thing)"], ["n", null, "(what is given)"]] },
  "bonvenon": { en: "welcome", parts: [["bon", null, "good"], ["ven", null, "to come"], ["on", null, "(a thing, wished)"]] },
  "nedankinde": { en: "you’re welcome", parts: [["ne", null, "not"], ["dank", null, "to thank"], ["ind", null, "worth"], ["e", null, "(how)"]], note: "Not worth thanking." },
  "malrapide": { en: "slowly", parts: [["mal", null, "the opposite of"], ["rapid", null, "fast"], ["e", null, "(how)"]] },
  "kompreneble": { en: "of course", parts: [["kompren", null, "to understand"], ["ebl", null, "possible"], ["e", null, "(how)"]], note: "Understandably." },
  "dudek": { en: "twenty", parts: [["du", null, "two"], ["dek", null, "ten"]] },
  "multekosta": { en: "expensive", parts: [["multe", null, "much"], ["kost", null, "to cost"], ["a", null, "(describes)"]] },
  "malmultekosta": { en: "cheap", parts: [["mal", null, "the opposite of"], ["multe", null, "much"], ["kost", null, "to cost"], ["a", null, "(describes)"]] },
  "bankaŭtomato": { en: "a cash machine", parts: [["bank", null, "a bank"], ["aŭtomat", null, "a machine"], ["o", null, "(a thing)"]] },
  "necesejo": { en: "a toilet", parts: [["neces", null, "necessary"], ["ej", null, "a place"], ["o", null, "(a thing)"]], note: "The necessary place." },
  "bongusta": { en: "delicious", parts: [["bon", null, "good"], ["gust", null, "a taste"], ["a", null, "(describes)"]] },
  "malsatas": { en: "am hungry", parts: [["mal", null, "the opposite of"], ["sat", null, "full"], ["as", null, "(now)"]] },
  "kokidaĵo": { en: "chicken (the food)", parts: [["kok", null, "a cock"], ["id", null, "a child of"], ["aĵ", null, "a thing made of"], ["o", null, "(a thing)"]] },
  "glaciaĵo": { en: "an ice cream", parts: [["glaci", null, "ice"], ["aĵ", null, "a thing made of"], ["o", null, "(a thing)"]] },
  "vinberoj": { en: "grapes", parts: [["vin", null, "wine"], ["ber", null, "a berry"], ["oj", null, "(many things)"]] },
  "malfermitaj": { en: "open", parts: [["mal", null, "the opposite of"], ["ferm", null, "to close"], ["it", null, "-ed"], ["aj", null, "(describes many)"]], note: "Unclosed." },
  "librovendejo": { en: "a bookshop", parts: [["libr", null, "a book"], ["vend", null, "to sell"], ["ej", null, "a place"], ["o", null, "(a thing)"]] },
  "stacidomo": { en: "a station", parts: [["staci", null, "a station"], ["dom", null, "a house"], ["o", null, "(a thing)"]] },
  "preĝejo": { en: "a church", parts: [["preĝ", null, "to pray"], ["ej", null, "a place"], ["o", null, "(a thing)"]] },
  "perdiĝis": { en: "got lost", parts: [["perd", null, "to lose"], ["iĝ", null, "to become"], ["is", null, "(past)"]] },
  "bushaltejo": { en: "a bus stop", parts: [["bus", null, "a bus"], ["halt", null, "to stop"], ["ej", null, "a place"], ["o", null, "(a thing)"]] },
  "aviadilo": { en: "a plane", parts: [["aviad", null, "aviation"], ["il", null, "a tool"], ["o", null, "(a thing)"]] },
  "flughaveno": { en: "an airport", parts: [["flug", null, "to fly"], ["haven", null, "a harbour"], ["o", null, "(a thing)"]] },
  "elirejo": { en: "an exit", parts: [["el", null, "out"], ["ir", null, "to go"], ["ej", null, "a place"], ["o", null, "(a thing)"]] },
  "enirejo": { en: "an entrance", parts: [["en", null, "in"], ["ir", null, "to go"], ["ej", null, "a place"], ["o", null, "(a thing)"]] },
  "matenmanĝo": { en: "breakfast", parts: [["maten", null, "morning"], ["manĝ", null, "to eat"], ["o", null, "(a thing)"]] },
  "ŝlosilo": { en: "a key", parts: [["ŝlos", null, "to lock"], ["il", null, "a tool"], ["o", null, "(a thing)"]] },
  "mantukon": { en: "a towel", parts: [["man", null, "a hand"], ["tuk", null, "a cloth"], ["on", null, "(a thing, marked)"]] },
  "usono": { en: "the United States", parts: [["Usono", null, "United States of North America"]], note: "From the letters U, S, O, N: an old name for the country, used by the architect Frank Lloyd Wright too." },
  "instruisto": { en: "a teacher", parts: [["instru", null, "to teach"], ["ist", null, "a person who does it"], ["o", null, "(a thing)"]] },
  "geavoj": { en: "grandparents", parts: [["ge", null, "both together"], ["av", null, "a grandfather"], ["oj", null, "(many things)"]] },
  "gepatroj": { en: "parents", parts: [["ge", null, "both together"], ["patr", null, "a father"], ["oj", null, "(many things)"]] },
  "semajnfino": { en: "a weekend", parts: [["semajn", null, "a week"], ["fin", null, "an end"], ["o", null, "(a thing)"]] },
  "piedpilkon": { en: "football", parts: [["pied", null, "a foot"], ["pilk", null, "a ball"], ["on", null, "(a thing, marked)"]] },
  "naskiĝtago": { en: "a birthday", parts: [["nask", null, "to give birth"], ["iĝ", null, "to become"], ["tag", null, "a day"], ["o", null, "(a thing)"]] },
  "ĉiutage": { en: "every day", parts: [["ĉiu", null, "every"], ["tag", null, "a day"], ["e", null, "(when)"]] },
  "posttagmeze": { en: "in the afternoon", parts: [["post", null, "after"], ["tag", null, "a day"], ["mez", null, "the middle"], ["e", null, "(when)"]] },
  "postmorgaŭ": { en: "the day after tomorrow", parts: [["post", null, "after"], ["morgaŭ", null, "tomorrow"]] },
  "dormema": { en: "sleepy", parts: [["dorm", null, "to sleep"], ["em", null, "inclined to"], ["a", null, "(describes)"]] },
  "maltrankvilas": { en: "am worried", parts: [["mal", null, "the opposite of"], ["trankvil", null, "calm"], ["as", null, "(now)"]] },
  "kapdoloron": { en: "a headache", parts: [["kap", null, "a head"], ["dolor", null, "a pain"], ["on", null, "(a thing, marked)"]] },
  "malsanulejo": { en: "a hospital", parts: [["mal", null, "the opposite of"], ["san", null, "healthy"], ["ul", null, "a person"], ["ej", null, "a place"], ["o", null, "(a thing)"]], note: "The place of ill people." },
  "resaniĝu": { en: "get well", parts: [["re", null, "again"], ["san", null, "healthy"], ["iĝ", null, "to become"], ["u", null, "(do it!)"]] },
  "interreto": { en: "the internet", parts: [["inter", null, "between"], ["ret", null, "a net"], ["o", null, "(a thing)"]] },
  "kristnaskon": { en: "Christmas", parts: [["Krist", null, "Christ"], ["nask", null, "to give birth"], ["on", null, "(a thing, marked)"]] },
  "proksimulon": { en: "a neighbour", parts: [["proksim", null, "near"], ["ul", null, "a person"], ["on", null, "(a thing, marked)"]] },
  "mirinde": { en: "wonderful", parts: [["mir", null, "to wonder"], ["ind", null, "worthy of"], ["e", null, "(how)"]] },
  "bonŝancon": { en: "good luck", parts: [["bon", null, "good"], ["ŝanc", null, "luck"], ["on", null, "(a thing, wished)"]] },
  "kuirejo": { en: "a kitchen", parts: [["kuir", null, "to cook"], ["ej", null, "a place"], ["o", null, "(a thing)"]] },
  "monujon": { en: "a wallet", parts: [["mon", null, "money"], ["uj", null, "a holder"], ["on", null, "(a thing, marked)"]] },
  "kunvenon": { en: "a meeting", parts: [["kun", null, "together"], ["ven", null, "to come"], ["on", null, "(a thing, marked)"]] },
  "komputilo": { en: "a computer", parts: [["komput", null, "to compute"], ["il", null, "a tool"], ["o", null, "(a thing)"]] },
  "survoje": { en: "on the way", parts: [["sur", null, "on"], ["voj", null, "a road"], ["e", null, "(where)"]] },
  "esperantujo": { en: "Esperanto-land", parts: [["esperant", null, "Esperanto"], ["uj", null, "a holder"], ["o", null, "(a thing)"]], note: "Wherever Esperanto is spoken." },
  "denaska": { en: "from birth", parts: [["de", null, "from"], ["nask", null, "to give birth"], ["a", null, "(describes)"]] },
};

// Word families: one piece, many words. Shown on the Words page.
window.ROOTS = [
  { root: "mal-", en: "the opposite of", words: [["bona", null, "good"], ["malbona", null, "bad"], ["granda", null, "big"], ["malgranda", null, "small"], ["varma", null, "warm"], ["malvarma", null, "cold"], ["juna", null, "young"], ["maljuna", null, "old"]] },
  { root: "-ej-", en: "a place for it", words: [["lernejo", null, "a school"], ["kuirejo", null, "a kitchen"], ["preĝejo", null, "a church"], ["kinejo", null, "a cinema"], ["necesejo", null, "a toilet"]] },
  { root: "-il-", en: "a tool for it", words: [["ŝlosilo", null, "a key"], ["tranĉilo", null, "a knife"], ["flugilo", null, "a wing"], ["komputilo", null, "a computer"]] },
  { root: "-ist-", en: "a person who does it", words: [["instruisto", null, "a teacher"], ["kuracisto", null, "a doctor"], ["kuiristo", null, "a cook"], ["muzikisto", null, "a musician"]] },
  { root: "-in-", en: "a woman", words: [["patro", null, "a father"], ["patrino", null, "a mother"], ["frato", null, "a brother"], ["fratino", null, "a sister"], ["reĝo", null, "a king"], ["reĝino", null, "a queen"]] },
  { root: "-et-, -eg-", en: "small and dear, great and strong", words: [["domo", null, "a house"], ["dometo", null, "a cottage"], ["domego", null, "a mansion"], ["varmeta", null, "lukewarm"], ["varmega", null, "boiling hot"]] },
  { root: "-ar-, -er-", en: "all together, one little piece", words: [["vorto", null, "a word"], ["vortaro", null, "a dictionary"], ["arbo", null, "a tree"], ["arbaro", null, "a forest"], ["neĝero", null, "a snowflake"]] },
  { root: "san", en: "healthy", words: [["sana", null, "healthy"], ["malsana", null, "ill"], ["malsanulo", null, "an ill person"], ["malsanulejo", null, "a hospital"], ["saniĝi", null, "to get well"]] },
  { root: "lern", en: "to learn", words: [["lerni", null, "to learn"], ["lernejo", null, "a school"], ["lernanto", null, "a pupil"], ["lernolibro", null, "a textbook"]] },
  { root: "esper", en: "to hope", words: [["esperi", null, "to hope"], ["espero", null, "hope"], ["malespero", null, "despair"], ["Esperanto", null, "the one who hopes"], ["esperantisto", null, "a speaker of Esperanto"]] },
  { root: "ki-, ti-, ĉi-, neni-", en: "the word table", words: [["kie", null, "where"], ["tie", null, "there"], ["ĉie", null, "everywhere"], ["nenie", null, "nowhere"], ["kiam", null, "when"], ["tiam", null, "then"], ["ĉiam", null, "always"], ["neniam", null, "never"]] },
  { root: "English cousins", en: "you know them already", words: [["birdo", null, "a bird"], ["suno", null, "the sun"], ["varma", null, "warm"], ["somero", null, "summer"], ["ŝipo", null, "a ship"], ["jes", null, "yes"], ["helpi", null, "to help"], ["trinki", null, "to drink"]] },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
