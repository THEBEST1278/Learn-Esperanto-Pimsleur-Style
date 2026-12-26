// Esperanto's part of the engine's tone tools (from the Thai course), which stay switched off: check() never
// finds a tone. What is used here:
//   CHANGES – Sounds › Word building: how Esperanto builds its words, one card for each pattern.
//   SOUNDS  – the pairs for Listen › Tricky sounds: words one sound apart; KINDS, their labels.
//   { key, title, note, words: [[Esperanto, pronunciation, meaning], ...] }   (pronunciation from app/lang.js)
// Every word should be checked by a native speaker (docs/REVIEW.md).
(function () {
  const R = th => (typeof window !== 'undefined' && window.LANG ? window.LANG.romanize(th) : require('./lang.js').romanize(th));
  const W = (th, en) => [th, R(th), en];
  const CHANGES = [
    { key: 'ends', title: 'One ending, one job', note: 'The last letter says what a word is: o for a thing, a for what it is like, e for how or when, i for the plain verb.',
      words: [W('muziko', 'music'), W('muzika', 'musical'), W('muzike', 'musically'), W('bela', 'beautiful'), W('bele', 'beautifully'), W('kanto', 'a song'), W('kanti', 'to sing')] },
    { key: 'many', title: 'More than one', note: 'Add j. The describing word takes it too.',
      words: [W('amiko', 'a friend'), W('amikoj', 'friends'), W('nova libro', 'a new book'), W('novaj libroj', 'new books'), W('mia frato', 'my brother'), W('miaj fratoj', 'my brothers')] },
    { key: 'n', title: 'The thing it is done to', note: 'Add n to the thing the verb is done to. It lets you put the words in any order you like.',
      words: [W('libro', 'a book'), W('mi legas libron', 'I read a book'), W('mi', 'I'), W('vi vidas min', 'you see me'), W('la hundo vidas la katon', 'the dog sees the cat'), W('la katon vidas la hundo', 'the dog sees the cat (it’s the cat that it sees)')] },
    { key: 'time', title: 'Yesterday, today, tomorrow', note: 'Is for the past, as for now, os for the future. It is the same for everyone and for every verb.',
      words: [W('mi iris', 'I went'), W('mi iras', 'I go'), W('mi iros', 'I will go'), W('estis', 'was'), W('estas', 'is'), W('estos', 'will be')] },
    { key: 'would', title: 'Would, and do it!', note: 'Us is would. U asks, tells or suggests.',
      words: [W('mi ŝatus', 'I would like'), W('mi povus', 'I could'), W('venu!', 'come!'), W('ni iru!', 'let’s go!'), W('ne zorgu!', 'don’t worry!')] },
    { key: 'ask', title: 'Asking', note: 'Put ĉu in front. Nothing else changes.',
      words: [W('vi havas', 'you have'), W('ĉu vi havas?', 'do you have?'), W('mi povas', 'I can'), W('ĉu mi povas?', 'can I?'), W('ĝi estas bona', 'it’s good'), W('ĉu ĝi estas bona?', 'is it good?')] },
    { key: 'mal', title: 'The opposite', note: 'Mal in front turns a word round, so you learn half as many.',
      words: [W('granda', 'big'), W('malgranda', 'small'), W('fermi', 'to close'), W('malfermi', 'to open'), W('amiko', 'a friend'), W('malamiko', 'an enemy'), W('dekstre', 'on the right'), W('maldekstre', 'on the left')] },
    { key: 'place', title: 'A place for it', note: 'Ej is a place.',
      words: [W('lerni', 'to learn'), W('lernejo', 'a school'), W('kuiri', 'to cook'), W('kuirejo', 'a kitchen'), W('preĝi', 'to pray'), W('preĝejo', 'a church'), W('laborejo', 'a workplace')] },
    { key: 'tool', title: 'A tool for it', note: 'Il is a tool.',
      words: [W('tranĉi', 'to cut'), W('tranĉilo', 'a knife'), W('ŝlosi', 'to lock'), W('ŝlosilo', 'a key'), W('skribi', 'to write'), W('skribilo', 'a pen')] },
    { key: 'person', title: 'Who does it', note: 'Ist does it for a living or all the time. An, a member of. Ul, a person who is like that.',
      words: [W('kuraci', 'to treat an illness'), W('kuracisto', 'a doctor'), W('usonano', 'an American'), W('urbano', 'a city person'), W('junulo', 'a young person'), W('malsanulo', 'an ill person')] },
    { key: 'family', title: 'Men, women, both', note: 'In makes a woman. Ge is both together.',
      words: [W('patro', 'a father'), W('patrino', 'a mother'), W('gepatroj', 'parents'), W('frato', 'a brother'), W('fratino', 'a sister'), W('gefratoj', 'brothers and sisters')] },
    { key: 'size', title: 'Bigger and smaller', note: 'Et makes a word small, eg makes it great.',
      words: [W('domo', 'a house'), W('dometo', 'a cottage'), W('domego', 'a mansion'), W('bona', 'good'), W('bonega', 'excellent'), W('pluvo', 'rain'), W('pluvego', 'a downpour')] },
    { key: 'become', title: 'To make, to become', note: 'Ig is to make it so, iĝ is to become so.',
      words: [W('bela', 'beautiful'), W('beligi', 'to make beautiful'), W('sana', 'healthy'), W('saniĝi', 'to get well'), W('sidi', 'to sit'), W('sidiĝi', 'to sit down'), W('edziĝi', 'to get married')] },
    { key: 'table', title: 'The word table', note: 'The front says the question, the back says the kind: e for a place, am for a time, u for a person, o for a thing.',
      words: [W('kie', 'where'), W('tie', 'there'), W('ie', 'somewhere'), W('ĉie', 'everywhere'), W('nenie', 'nowhere'), W('kiam', 'when'), W('tiam', 'then'), W('ĉiam', 'always'), W('kiu', 'who'), W('ĉiu', 'everyone'), W('neniu', 'nobody')] },
    { key: 'whose', title: 'My, your, his', note: 'Add a to the person.',
      words: [W('mi', 'I'), W('mia', 'my'), W('vi', 'you'), W('via', 'your'), W('li', 'he'), W('lia', 'his'), W('ŝi', 'she'), W('ŝia', 'her'), W('ni', 'we'), W('nia', 'our'), W('ili', 'they'), W('ilia', 'their')] },
    { key: 'more', title: 'More and most', note: 'Pli is more and plej is most. Ol is than.',
      words: [W('bona', 'good'), W('pli bona', 'better'), W('la plej bona', 'the best'), W('pli bona ol tio', 'better than that'), W('malpli', 'less')] },
    { key: 'count', title: 'All the numbers', note: 'Tens are run together. The rest stands side by side.',
      words: [W('dek du', 'twelve'), W('dudek', 'twenty'), W('dudek du', 'twenty-two'), W('ducent', 'two hundred'), W('la dua', 'the second'), W('duono', 'a half')] },
  ];
  // Words one sound apart, for Listen › Tricky sounds.
  const SOUNDS = [
    { key: 'ts-1', kind: 'ts', title: 'celo or selo', words: [W('celo', 'a goal'), W('selo', 'a saddle')] },
    { key: 'ch-1', kind: 'ch', title: 'caro or ĉaro', words: [W('caro', 'a tsar'), W('ĉaro', 'a cart')] },
    { key: 'ch-2', kind: 'ch', title: 'celo or ĉelo', words: [W('celo', 'a goal'), W('ĉelo', 'a cell')] },
    { key: 'sh-1', kind: 'sh', title: 'sako or ŝako', words: [W('sako', 'a bag'), W('ŝako', 'chess')] },
    { key: 'zh-1', kind: 'zh', title: 'aĝo or aĵo', words: [W('aĝo', 'an age'), W('aĵo', 'a thing')] },
    { key: 'gj-1', kind: 'gj', title: 'ago or aĝo', words: [W('ago', 'a deed'), W('aĝo', 'an age')] },
    { key: 'gj-2', kind: 'gj', title: 'regi or reĝi', words: [W('regi', 'to rule'), W('reĝi', 'to be king')] },
    { key: 'jch-1', kind: 'jch', title: 'ĝeno or ĉeno', words: [W('ĝeno', 'a bother'), W('ĉeno', 'a chain')] },
    { key: 'sz-1', kind: 'sz', title: 'roso or rozo', words: [W('roso', 'dew'), W('rozo', 'a rose')] },
    { key: 'tense-1', kind: 'tense', title: 'estas or estis', words: [W('estas', 'is'), W('estis', 'was')] },
    { key: 'tense-2', kind: 'tense', title: 'venas or venos', words: [W('venas', 'comes'), W('venos', 'will come')] },
    { key: 'tense-3', kind: 'tense', title: 'iris or iros', words: [W('iris', 'went'), W('iros', 'will go')] },
    { key: 'many-1', kind: 'many', title: 'libro or libroj', words: [W('libro', 'a book'), W('libroj', 'books')] },
    { key: 'many-2', kind: 'many', title: 'amiko or amikoj', words: [W('amiko', 'a friend'), W('amikoj', 'friends')] },
  ];
  const KINDS = { ts: 'c or s', ch: 'c or ĉ', sh: 's or ŝ', zh: 'ĝ or ĵ', gj: 'g or ĝ', jch: 'ĝ or ĉ', sz: 's or z', tense: 'then, now or later', many: 'one or many' };

  const api = {
    check: () => null,
    tagFor: () => '',
    CONTRASTS: [], CHANGES, SOUNDS, KINDS,
    CHART: { heads: [], cols: [], rows: {} },
    LIST: [], LABEL: {}, SHORT: {}, CONTOUR: {}, TONE_NAMES: {}, TONE_HOW: {}, TONE_SHORT: {}, BY_SYLLABLE: true,
    SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {},
  };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
