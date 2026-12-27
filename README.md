# Learn Esperanto by Ear

*Esperanto per la oreloj*

A free, audio-first course in **spoken Esperanto**, learned **by listening and speaking, with no reading required
at the start**. **Every phrase comes with a pronunciation guide in English letters**, the strong syllable in
capitals: *Saluton* is *sah-LOO-tohn*.

It is built from [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) by NewhopeLaw: the same method and
the same engine, made for Esperanto.

## How to use it

1. **Every day: Words.** Press Start. About 15 minutes.
2. **After each unit: Talk.** Its lesson puts the words in a conversation. Hands free, 20 to 30 minutes.
3. **From the second week: Sounds.** What the letters say, and how words are built, a few minutes a day.
4. **A few minutes, when you can: Listen › Tricky sounds.**

The **Today** card on the Words tab always says what's next. See [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## Pronunciation

- **The pronunciation guide** is made from the spelling by `app/lang.js`: one letter is one sound, and the strong syllable
  is always the last but one, so it needs no word lists.
- **Sounds** ([app/letters.js](app/letters.js)): the five vowels and the stress, the letters with hats, the letters that
  surprise (*c*, *j*, *sc*, *kv*), and the glides (*aj*, *oj*, *aŭ*, *eŭ*). **Read** shows phrases you know by ear in
  Esperanto spelling.
- **Sounds › Word building** ([app/tones.js](app/tones.js)): 17 cards that show the endings and the pieces words are made of
  (*sana*, *malsana*, *malsanulejo*).
- **Listen › Tricky sounds:** 14 pairs one sound apart: *celo* / *selo*, *sako* / *ŝako*, *estas* / *estis*,
  *libro* / *libroj*.

## The method

- **Words** is audio flashcards with spaced repetition. Every phrase has two cards: *What does this
  mean?* (Esperanto → English) and *How do you say…?* (English → Esperanto).
- **One you.** *Vi* is for everyone, one person or many.
- **A man and a woman** say the same things, so the voice you pick is only the one you answer with.
- **Talk** is a Pimsleur-style lesson for each unit, built around a conversation
  ([app/dialogues.js](app/dialogues.js)).
- **Word stories and families** (Words › Families): *mal-*, the opposite; *-ej-*, a place; *-il-*, a tool; and whole
  words taken apart, such as *necesejo*, the necessary place.
- **Songs and poems:** *Frato Jakobo* (Frère Jacques), *La Espero*, *La Vojo* and *Ho, mia kor'* by Zamenhof, and Psalm 23
  in his translation.

### The voices

There is no Esperanto computer voice, so Microsoft's Polish neural voices, Marek (called Karlo here) and Zofia (Klara),
read it from a Polish spelling of each word (`tools/eo.py`). Polish has the same five vowels and puts the strong syllable in
the same place. They are made with
[edge-tts](https://github.com/rany2/edge-tts) (`tools/generate_audio.py`). Recordings by fluent speakers
replace them phrase by phrase: record on [record.html](record.html), steps in
[docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Status

- **A1, Units 1 to 30** and **A2, Units 31 to 37**: 615 phrases, 37 conversations, 148 new sentences for
  listening, 5 songs, 23 sound cards, 17 word-building cards and 14 sound pairs.
- Every phrase should be checked by a fluent speaker: [docs/REVIEW.md](docs/REVIEW.md) lists the ones
  we are least sure of.

## Project layout

```
index.html              the app (the home page)
app/lang.js             everything about Esperanto the engine needs: voices, sound rules, pronunciation guide
app/course.js           course content: units and phrases  ← add material here
app/dialogues.js        a conversation for each unit's Talk lesson
app/lexicon.js          the meaning of each word, for the word card
app/letters.js          the Sounds tab
app/tones.js            word building, and the pairs for Tricky sounds
app/drills.js           sentences for Listen: New sentences, Build, Fill in the blank, Write what you hear
app/texts.js            short texts to read, with questions (Letters › Read)
app/etymology.js        word stories and word families
app/songs.js            the songs
app/app.js              player, scheduling, speech, sessions (from the Thai course)
audio/male, audio/female    computer voice recordings (tools/generate_audio.py)
audio/native            fluent speaker recordings (tools/add_native.py)
tools/eo.py             the word rules the tools share with app/lang.js
worker/                 sync between devices (a Cloudflare Worker)
```

### Adding phrases

```js
I('like-coffee', 'I love coffee', 'Mi amas kafon.', '[Ami] is to love.'),
I('my-name', 'my name is {Karlo|Klara}', 'Mia nomo estas {Karlo|Klara}.'),   // the man's voice | the woman's voice
```

Then:

```sh
pip install edge-tts
node tools/check_course.js          # catch mistakes: duplicates, word meanings
python tools/generate_audio.py      # computer voices for every new phrase
node tools/recording_list.js        # update the recording lists
sh tools/bump.sh                    # new version, so installed apps update themselves
```

## Anki deck

The whole course (not the songs) is also an Anki deck, with subdecks for the units, the sounds, the
conversations, the new sentences and the word families, and the same recordings (a fluent speaker's
where there is one). `.github/workflows/anki.yml` rebuilds it whenever the course or its audio changes
and attaches it to the [anki release](../../releases/tag/anki); the Words and Help tabs link to it. To
build it yourself: `pip install genanki && python tools/make_anki.py`.

## Publishing

Plain static files: nothing to build. **Settings › Pages**, branch `main`, folder `/ (root)`. Sync
between devices runs on a small Cloudflare Worker (`worker/`, `syncUrl` in `app/lang.js`); to redeploy:
`cd worker && npm install && npx wrangler deploy`.

## License

CC BY-SA 4.0, as the Thai course it is built from. See [LICENSE](LICENSE).
