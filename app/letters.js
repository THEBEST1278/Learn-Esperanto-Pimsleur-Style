// Esperanto sounds and spelling, for the Sounds tab: the five vowels and the stress, the letters with hats, the
// letters that surprise (c, j, sc, kv), and the glides (aj, oj, aŭ, eŭ).
//
// Each item is one sound.
//   th      – how it is written (shown big)
//   name    – a key word with it, said by the Esperanto voice
//   rom     – the key word in the pronunciation guide (from app/lang.js)
//   kind    – 'vowel', 'cons', 'end' or 'spell'
//   sound   – the sound in the guide, short: shown big on the card
//   say     – what the English narrator says about it
//   example – a phrase with it {th, en}
//   spell   – the letters that spell it, to light them up in the example
// Every example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (key, kind, th, name, sound, say, example, spell) => ({ id: 'L:' + key, th, name, kind, sound, say, example, spell: spell || [window.LANG.lower(th)] });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: "vowels", title: "Sounds 1 · Five vowels",
        items: [
          S("a", "vowel", "a", "pano", "ah", "A is ah, as in father. Every vowel in Esperanto is short, clear and always the same", ex("Dankon!", "Thank you!")),
          S("e", "vowel", "e", "bela", "eh", "E is the e of bed. At the end of a word too: bone is boh-neh, never boh-nee", ex("Bone.", "Good.")),
          S("i", "vowel", "i", "mi", "ee", "I is ee, as in machine", ex("Mi scias.", "I know.")),
          S("o", "vowel", "o", "domo", "oh", "O is oh without the glide at the end. The name of every thing ends in it", ex("Saluton!", "Hello!")),
          S("u", "vowel", "u", "suno", "oo", "U is the oo of moon", ex("Unu, du.", "One, two.")),
          S("stress", "vowel", "1-2", "familio", "1-2", "The strong syllable is always the one before the last: fa-mi-LI-o. There are no exceptions, not one", ex("Bonan tagon!", "Good day!"), ["io"]),
        ],
      },
      {
        key: "hats", title: "Sounds 2 · Letters with hats",
        items: [
          S("ch", "cons", "ĉ", "ĉu", "ch", "Ĉ is the ch of church", ex("Ĉu vere?", "Really?"), ["ĉ"]),
          S("gh", "cons", "ĝ", "ĝardeno", "j", "Ĝ is the j of jam", ex("Ĝis!", "See you!"), ["ĝ"]),
          S("jh", "cons", "ĵ", "ĵaŭdo", "zh", "Ĵ is the sound in the middle of pleasure", ex("Ĵaŭdo.", "Thursday."), ["ĵ"]),
          S("sh", "cons", "ŝ", "ŝi", "sh", "Ŝ is the sh of ship", ex("Mi ŝatas ĝin.", "I like it."), ["ŝ"]),
          S("hh", "cons", "ĥ", "eĥo", "kh", "Ĥ is a scrape at the back of the throat, the ch of Scottish loch. It is rare: eĥo, an echo; ĥoro, a choir", ex("Eĥo.", "An echo."), ["ĥ"]),
        ],
      },
      {
        key: "cons", title: "Sounds 3 · Letters that surprise",
        items: [
          S("c", "cons", "c", "cent", "ts", "C is ts, as in cats, even at the start of a word", ex("Cent eŭroj.", "A hundred euros."), ["c"]),
          S("j", "cons", "j", "jes", "y", "J is the y of yes", ex("Jes!", "Yes!"), ["j"]),
          S("g", "cons", "g", "granda", "g", "G is always the g of go, never the g of gem", ex("Mi legas.", "I'm reading."), ["g"]),
          S("r", "cons", "r", "ruĝa", "r", "R is a tap or a short roll of the tongue, and it is always said", ex("Tri, kvar.", "Three, four."), ["r"]),
          S("s", "cons", "s", "rozo", "s, z", "S is always the s of sun: never a z between vowels. The z has its own letter", ex("Mi estas ĉi tie.", "I am here."), ["s"]),
          S("sc", "cons", "sc", "scii", "s-ts", "S and then ts, one after the other. Say it slowly at first: this sun", ex("Mi ne scias.", "I don't know."), ["sc"]),
          S("kv", "cons", "kv, gv", "kvin", "kv", "K and v together, with nothing in between: kvar, four; lingvo, a language", ex("Kvin.", "Five."), ["kv"]),
        ],
      },
      {
        key: "glides", title: "Sounds 4 · Two letters, one beat",
        items: [
          S("aj", "spell", "aj", "kaj", "igh", "Aj rhymes with high. You will hear it whenever there is more than one of something good", ex("Kaj vi?", "And you?"), ["aj"]),
          S("oj", "spell", "oj", "amikoj", "oy", "Oj is the oy of boy: the sound of more than one", ex("Novaj amikoj.", "New friends."), ["oj"]),
          S("au", "spell", "aŭ", "hodiaŭ", "ow", "Aŭ is the ow of how. The letter ŭ is only a short w", ex("Ankaŭ mi.", "Me too."), ["aŭ"]),
          S("eu", "spell", "eŭ", "eŭro", "eh-oo", "Eh and a short oo, run together", ex("Eŭropo.", "Europe."), ["eŭ"]),
          S("hiatus", "spell", "i-o, i-a", "mia", "ee-ah", "Two full vowels are two syllables: mi-a, ki-o, ti-e. Only j and ŭ are short", ex("Kio estas tio?", "What is this?"), ["io", "ia"]),
        ],
      },
    ],
  };

  // The pronunciation guide comes from app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = window.LANG.romanize(it.name);
    it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
