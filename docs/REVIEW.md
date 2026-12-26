# Checking the Esperanto: a guide for fluent speakers

The course was written by Claude, not by a fluent speaker, so every phrase needs a fluent speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would people actually say it this way?** The course teaches everyday Esperanto as it is spoken at meetings and online. If people would say it differently, change it.
2. **The pronunciation guide** under each phrase (*Dankon* → *DAHN-kohn*). It is made by rules in [app/lang.js](../app/lang.js); the few words read another way are in `SAID`.
3. **The English meaning** and the short notes the narrator reads.
4. **The computer voice.** Listen to the phrase in the app: if the voice says a word wrong, note it. A
   recording of yours (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `hello`) and the
correction. After changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look:

- **The Sounds tab** in [app/letters.js](../app/letters.js) and [app/tones.js](../app/tones.js): the key words, how
  each sound is described for an English speaker, and the pairs for Tricky sounds.
- **New sentences** in [app/drills.js](../app/drills.js).
- **Word stories and families** in [app/etymology.js](../app/etymology.js). Please flag any that are wrong.
- **Songs** in [app/songs.js](../app/songs.js).
- **Word meanings** in [app/lexicon.js](../app/lexicon.js).

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| the whole course | natural, everyday Esperanto? Anything that sounds like word-for-word English? |
| `hi` | *Sal!*: right for a beginner to use? |
| `atm`, `password` | *bankaŭtomato*, *vifio*: the words you use? |
| `keep-change` | *La resto estas por vi.* |
| `takeaway` | *Por kunporti, mi petas.* |
| `married` | *edziĝinta* for everyone, with a note about *edziniĝinta* |
| `teacher`, `student`, `friend` | one form for men and women: as you would say it? |
| `call-me`, `call-later` | *voki*, or *telefoni*? |
| `half-past` | *La tria kaj duono* |
| `fever`, `a-cold` | *Mi havas febron*, *Mi malvarmumis* |
| `god-willing`, `god-bless`, `blessing-food`, `christmas` | The faith unit: *Se Dio volas*, *Dio benu vin*, *Benu, Sinjoro, ĉi tiun manĝon*, *Feliĉan Kristnaskon*. Is it what believers say? |
| `meet-saturday` | *Ĉu ni renkontiĝu sabate?* |
| `native-speaker` | the note about how many people have spoken it from birth |
| `jakobo` (song) | our own words to the tune of Frère Jacques |
| `espero`, `vojo`, `koro` (songs) | Zamenhof's texts, written from memory: checked against a printed edition? |
| `psalmo` | Psalm 23:1–2, checked against the Londona Biblio? |
| *h* and *ĥ*, *kv* | The Polish voices say *h* almost like *ĥ*, and *kv* almost like *kf*. A recording by a fluent speaker helps most here. |
| Words that look English | The voices read about a hundred words as if they were English (*bone*, *sub*, *mapo*, *vi*). Each has its own spelling for them now, in `WORDS` in `tools/eo.py`. If you hear another one, add it there. |
