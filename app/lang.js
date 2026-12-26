// The language this app teaches: Esperanto. Everything the engine (app.js) needs to know about it is here.
//
// The pronunciation guide is made here from the spelling, in English letters, the strong syllable in capitals:
// saluton sah-LOO-tohn, Mi komprenas mee kohm-PREH-nahs. The strong syllable is always the last but one.
//   a ah, e eh, i ee, o oh, u oo, aj igh, ej ay, oj oy, uj ooy, aŭ ow, eŭ ehw;
//   c ts, ĉ ch, ĝ j, ĥ kh, ĵ zh, ŝ sh, j y.
(function () {
  const lower = s => String(s).toLowerCase();
  const upper = s => String(s).toUpperCase();
  // The few words that are not read by the rules.
  const SAID = { 'sim-karton': 'sim-KAHR-tohn', 'sim-karto': 'sim-KAHR-toh', zamenhof: 'ZAH-men-hohf' };
  const VOWELS = { aj: 'igh', ej: 'ay', oj: 'oy', uj: 'ooy', 'aŭ': 'ow', 'eŭ': 'ehw', a: 'ah', e: 'eh', i: 'ee', o: 'oh', u: 'oo' };
  const CONS = { c: 'ts', 'ĉ': 'ch', 'ĝ': 'j', 'ĥ': 'kh', 'ĵ': 'zh', 'ŝ': 'sh', j: 'y', 'ŭ': 'w' };
  const isV = t => t in VOWELS;
  // A j or ŭ after a vowel belongs to it, unless another vowel follows (kaj, but ma-jo).
  const TOKEN = /(?:[aeou]j|[ae]ŭ)(?![aeiou])|./gu;
  function split(w) {
    const t = w.match(TOKEN) || [];
    const at = t.map((x, i) => (isV(x) ? i : -1)).filter(i => i >= 0);
    if (at.length < 2) return [t];
    const cut = at.slice(1).map((v, k) => {
      const n = v - at[k] - 1;                                                    // consonants between the two vowels
      if (n < 2) return v - n;
      return (/^[rl]$/.test(t[v - 1]) && /^[bpdtkgfv]$/.test(t[v - 2])) || (t[v - 1] === 'v' && /^[kg]$/.test(t[v - 2])) ? v - 2 : v - 1;
    });
    return [0, ...cut].map((c, i) => t.slice(c, cut[i]));
  }
  const spell = t => t.map((x, i) => (x === 'e' && i < t.length - 1 ? 'e' : VOWELS[x] || CONS[x] || x)).join('');
  function word(wd) {
    if (!/\p{L}/u.test(wd)) return wd;
    const whole = lower(wd).replace(/['’]/g, '');
    if (SAID[whole]) return SAID[whole];
    return wd.split('-').filter(Boolean).map(p => {
      const g = split(lower(p).replace(/['’]/g, '')), n = g.length;
      return g.map(spell).map((x, i) => (n > 1 && i === n - 2 ? upper(x) : x)).join('-');
    }).join('-');
  }
  // Names keep their capital when they start a sentence (any other capital there is lowered, so a word
  // has one recording and one meaning however it is written). tools/eo.py reads this list too.
  const NAMES = ['karlo', 'klara', 'johano', 'elza', 'maria', 'jakobo', 'zamenhof', 'esperanto', 'esperanton', 'usono', 'parizo', 'londono', 'varsovio', 'italio', 'japanio', 'eŭropo', 'dio', 'jesuo', 'kristo', 'biblio', 'biblion', 'eternulo', 'sim-karton', 'kristnaskon', 'paskon'];
  const LET = 'A-Za-zĉĝĥĵŝŭĈĜĤĴŜŬ';
  const WORD = new RegExp(`[${LET}]+(?:-[${LET}]+)*`, 'g');

  const api = {
    code: 'eo',
    bcp47: 'eo',
    name: 'Esperanto',
    dir: 'ltr',
    // The two people in every conversation (Microsoft's Polish voices Marek and Zofia, reading
    // Esperanto from a respelling, tools/eo.py, until speakers' own recordings replace them).
    speakers: { male: 'Karlo', female: 'Klara' },
    testPhrase: 'Saluton! Kiel vi fartas?',
    notLetters: new RegExp(`[^${LET}'’-]`, 'g'),
    wordRe: new RegExp(`[${LET}]`),
    // The guide has one unit per word.
    romUnit: /[^\s—–]+/g,
    plainReading: false,
    stripPoints: s => s,
    lower,
    upper,
    // Speech recognition: compare without capitals or punctuation.
    speechNorm: s => lower(s).replace(/[\s.,!?…'’"“”«»:;()—–-]/g, ''),
    syncUrl: 'https://learn-esperanto-sync.businessempire767.workers.dev',

    // Letters › Sounds: which characters of `text` spell the sound of the card `it` (it.spell: the ways
    // to write it, e.g. ['aŭ']).
    part(it, text) {
      const on = [...text].map(() => false);
      const low = lower(text);
      for (const s of it.spell || [lower(it.th)]) {
        let i = low.indexOf(s);
        while (i >= 0) { for (let k = i; k < i + s.length; k++) on[k] = true; i = low.indexOf(s, i + 1); }
      }
      return on;
    },

    // The Sounds tab: what the letters say, and how words are built.
    letters: {
      tab: 'Sounds',
      kinds: { vowel: 'sound', cons: 'sound', end: 'sound', spell: 'spelling' },
      intro: k => 'This is said like this:',
      ask: k => 'How do you say this?',
      which: k => 'Which letters spell this sound? Picture them.',
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} sounds, a few new ones each round`,
      spoken: true,
      today: 'Five minutes on Esperanto sounds and spelling.',
    },

    // The pronunciation guide: English letters, one unit per word, the stressed syllable in capitals.
    romanize(text) {
      return String(text || '').replace(WORD, w => word(w)).replace(/(\p{L})['’]/gu, '$1').replace(/[“”]/g, '"');
    },
    // The key of a word's own recording and meaning: the word itself, with the capital lowered when it
    // is only there because the sentence starts (not for names).
    wordKey(text, from, to) {
      const w = text.slice(from, to).replace(api.notLetters, '').replace(/^[-'’]+|[-'’]+$/g, '').replace('’', "'");
      const at = from + Math.max(0, text.slice(from, to).search(api.wordRe));
      const before = text.slice(0, at).replace(/[\s"“”'()—–-]+$/, '');
      const starts = !before || /[.!?…:]$/.test(before);
      const bare = lower(w).replace(/['’].*$/, '');
      return starts && /^[A-ZĈĜĤĴŜŬ]/.test(w) && !NAMES.includes(bare) && !/^[A-Z]{2,}$/.test(w) ? lower(w.charAt(0)) + w.slice(1) : w;
    },
    // Syllables of a word: [{ ch, text, stressed }] (text in the guide).
    syllables(w) { return word(w).split('-').map((s, i, a) => ({ ch: a.length === 1 ? w : '', text: lower(s), stressed: a.length < 2 || s !== lower(s) })); },
    word,

    // A name can depend on the voice: Mia nomo estas {Karlo|Klara}.
    //   {m|f}      the speaker's form: male | female
    //   {>m|f}     the listener's form: to a man | to a woman
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
