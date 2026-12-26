// Songs for the Song tab. Only words that are free to use: old songs whose writers died long ago, traditional
// children's songs, and a Bible verse from an old translation. (A modern song needs its writer's permission;
// one without it can still be "words only", with sections: [], teaching its vocabulary.)
//   sections: lines of th (Esperanto), en (meaning), gloss: [English, Esperanto] pairs in English order, so
//             the meaning lights up word by word. rom (pronunciation guide) comes from app/lang.js.
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
//   source, sourceLabel: where to hear it sung
// node tools/check_course.js checks these too. Every line should be checked by a fluent speaker.
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
window.SONGS = [
  {
    id: "jakobo",
    title: "Frato Jakobo",
    titleEn: "Brother Jacob",
    artist: "Traditional tune · words written for this course",
    source: '',
    video: '',
    about: "You already know the tune: Frère Jacques. The easiest place to start.",
    sections: [
      { name: "Song", lines: [
        { th: "frato Jakobo, frato Jakobo", en: "brother Jacob, brother Jacob", gloss: [["brother", "frato"], ["Jacob", "Jakobo"]] },
        { th: "ĉu vi dormas? ĉu vi dormas?", en: "are you sleeping? are you sleeping?", gloss: [["sleeping", "dormas"], ["you", "vi"]] },
        { th: "sonas la matena sonorilo", en: "the morning bell is ringing", gloss: [["ringing", "sonas"], ["the", "la"], ["morning", "matena"], ["bell", "sonorilo"]] },
        { th: "din, don, dan! din, don, dan!", en: "ding, dang, dong! ding, dang, dong!", gloss: [["ding", "din"], ["dang", "don"], ["dong", "dan"]] },
      ] },
    ],
    words: [
      { id: "song-you-sleep", en: "are you sleeping?", th: "Ĉu vi dormas?" },
      { id: "song-bell", en: "the morning bell", th: "La matena sonorilo." },
      { id: "song-brother", en: "brother", th: "Frato." },
    ],
  },
  {
    id: "espero",
    title: "La Espero",
    titleEn: "The Hope",
    artist: "L. L. Zamenhof, 1890 · tune by Félicien Menu de Ménil",
    source: yt("La Espero himno Esperanto"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "The anthem of the Esperanto movement. It is sung at the opening of every World Congress, by people from a hundred countries who all know the words.",
    sections: [
      { name: "Verse 1", lines: [
        { th: "en la mondon venis nova sento", en: "into the world came a new feeling", gloss: [["into", "en"], ["the world", "la mondon"], ["came", "venis"], ["new", "nova"], ["feeling", "sento"]] },
        { th: "tra la mondo iras forta voko", en: "through the world goes a strong call", gloss: [["through", "tra"], ["the world", "la mondo"], ["goes", "iras"], ["strong", "forta"], ["call", "voko"]] },
        { th: "per flugiloj de facila vento", en: "on wings of an easy wind", gloss: [["on", "per"], ["wings", "flugiloj"], ["of", "de"], ["easy", "facila"], ["wind", "vento"]] },
        { th: "nun de loko flugu ĝi al loko", en: "now let it fly from place to place", gloss: [["now", "nun"], ["let fly", "flugu"], ["it", "ĝi"], ["from", "de"], ["to", "al"], ["place", "loko"]] },
      ] },
      { name: "Verse 2", lines: [
        { th: "ne al glavo sangon soifanta", en: "not to a sword that thirsts for blood", gloss: [["not", "ne"], ["to", "al"], ["sword", "glavo"], ["thirsts", "soifanta"], ["blood", "sangon"]] },
        { th: "ĝi la homan tiras familion", en: "does it draw the human family", gloss: [["it", "ĝi"], ["draw", "tiras"], ["human", "homan"], ["family", "familion"]] },
        { th: "al la mond’ eterne militanta", en: "to the world for ever at war", gloss: [["to", "al"], ["the world", "la mond’"], ["for ever", "eterne"], ["at war", "militanta"]] },
        { th: "ĝi promesas sanktan harmonion", en: "it promises holy harmony", gloss: [["it", "ĝi"], ["promises", "promesas"], ["holy", "sanktan"], ["harmony", "harmonion"]] },
      ] },
    ],
    words: [
      { id: "song-new-feeling", en: "a new feeling", th: "Nova sento." },
      { id: "song-wings", en: "wings", th: "Flugiloj." },
      { id: "song-strong-call", en: "a strong call", th: "Forta voko." },
      { id: "song-world", en: "the whole world", th: "La tuta mondo." },
    ],
  },
  {
    id: "vojo",
    title: "La Vojo",
    titleEn: "The Way",
    artist: "L. L. Zamenhof, 1896 · a poem",
    source: yt("La Vojo Zamenhof Esperanto kanto"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "Zamenhof wrote it when the work was going badly: keep walking, step by step. Say it slowly, like a promise.",
    sections: [
      { name: "Verse", lines: [
        { th: "tra densa mallumo briletas la celo", en: "through thick darkness the goal glimmers", gloss: [["through", "tra"], ["thick", "densa"], ["darkness", "mallumo"], ["glimmers", "briletas"], ["the goal", "la celo"]] },
        { th: "al kiu kuraĝe ni iras", en: "towards which we bravely go", gloss: [["towards", "al"], ["which", "kiu"], ["bravely", "kuraĝe"], ["we", "ni"], ["go", "iras"]] },
        { th: "simile al stelo en nokta ĉielo", en: "like a star in the night sky", gloss: [["like", "simile al"], ["star", "stelo"], ["in", "en"], ["night", "nokta"], ["sky", "ĉielo"]] },
        { th: "al ni la direkton ĝi diras", en: "it tells us the way", gloss: [["it", "ĝi"], ["tells", "diras"], ["us", "ni"], ["the way", "la direkton"]] },
      ] },
    ],
    words: [
      { id: "song-goal", en: "the goal", th: "La celo." },
      { id: "song-darkness", en: "darkness", th: "Mallumo." },
      { id: "song-star", en: "a star in the sky", th: "Stelo en la ĉielo." },
      { id: "song-bravely", en: "bravely", th: "Kuraĝe." },
    ],
  },
  {
    id: "koro",
    title: "Ho, mia kor’",
    titleEn: "O my heart",
    artist: "L. L. Zamenhof, 1887 · a poem",
    source: yt("Ho mia kor Zamenhof"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "One of the first poems ever written in Esperanto. After years of work, in the days before the first book came out, its maker’s heart would not be still.",
    sections: [
      { name: "Verse", lines: [
        { th: "ho, mia kor’, ne batu maltrankvile", en: "o my heart, do not beat so restlessly", gloss: [["o", "ho"], ["my", "mia"], ["heart", "kor’"], ["not", "ne"], ["beat", "batu"], ["restlessly", "maltrankvile"]] },
        { th: "el mia brusto nun ne saltu for", en: "do not leap out of my chest now", gloss: [["out of", "el"], ["my", "mia"], ["chest", "brusto"], ["now", "nun"], ["not", "ne"], ["leap", "saltu for"]] },
        { th: "jam teni min ne povas mi facile", en: "I can hardly hold myself any more", gloss: [["hold", "teni"], ["myself", "min"], ["can", "povas"], ["I", "mi"], ["hardly", "ne"], ["any more", "jam"]] },
      ] },
    ],
    words: [
      { id: "song-heart", en: "my heart", th: "Mia koro." },
      { id: "song-chest", en: "the chest", th: "La brusto." },
      { id: "song-restlessly", en: "restlessly", th: "Maltrankvile." },
    ],
  },
  {
    id: "psalmo",
    title: "La Eternulo estas mia paŝtisto",
    titleEn: "Psalm 23",
    artist: "Psalm 23:1–2 · from the Bible that Zamenhof translated",
    source: '',
    video: '',
    about: "The Lord is my shepherd, in the words of the Esperanto Bible. Read slowly, and let each phrase rest.",
    sections: [
      { name: "Verses 1 and 2", lines: [
        { th: "la Eternulo estas mia paŝtisto", en: "the Eternal One is my shepherd", gloss: [["the Eternal One", "la Eternulo"], ["is", "estas"], ["my", "mia"], ["shepherd", "paŝtisto"]] },
        { th: "mi mankon ne havos", en: "I will have no want", gloss: [["I", "mi"], ["no", "ne"], ["want", "mankon"], ["have", "havos"]] },
        { th: "sur verdaj herbejoj li ripozigas min", en: "on green meadows he lets me rest", gloss: [["on", "sur"], ["green", "verdaj"], ["meadows", "herbejoj"], ["he", "li"], ["rest", "ripozigas"], ["me", "min"]] },
        { th: "apud trankvilaj akvoj li kondukas min", en: "by calm waters he leads me", gloss: [["by", "apud"], ["calm", "trankvilaj"], ["waters", "akvoj"], ["he", "li"], ["leads", "kondukas"], ["me", "min"]] },
      ] },
    ],
    words: [
      { id: "song-shepherd", en: "a shepherd", th: "Paŝtisto." },
      { id: "song-meadow", en: "a green meadow", th: "Verda herbejo." },
      { id: "song-calm", en: "calm water", th: "Trankvila akvo." },
    ],
  },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
