"""Esperanto text helpers for the tools: words and their keys (the same rules as app/lang.js), and the voices' text."""
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
_L = 'A-Za-zĉĝĥĵŝŭĈĜĤĴŜŬńłżŃŁŻ'  # Esperanto, and the Polish letters of the respelling
LETTERS = _L + "'’\\-"  # letters, the apostrophe and the hyphen (app/lang.js: notLetters)
WORD_RE = re.compile(f"[{_L}]+(?:-[{_L}]+)*")
UNIT_RE = re.compile('[^\\s—–]+')
_names = re.search(r"const NAMES = \[([^\]]*)\]", (ROOT / 'app' / 'lang.js').read_text(encoding='utf-8'))
NAMES = set(re.findall(r"'([^']+)'", _names.group(1))) if _names else set()

# There is no Esperanto voice, so two Polish ones read it, from a Polish spelling of each word. Polish has the same five
# vowels and nearly all the consonants, and its strong syllable is the last but one, as in Esperanto.
MAP = {'ĉ': 'cz', 'ĝ': 'dż', 'ĥ': 'ch', 'ĵ': 'ż', 'ŝ': 'sz', 'ŭ': 'ł', 'v': 'w'}
# Short words the voices would spell out, take for an abbreviation or swallow.
WORDS = {'kie': 'kiije', 'kien': 'kiijen', 'tie': 'tiije', 'tien': 'tiijen', 'kiu': 'kijju', 'kiun': 'kijjun', 'kiel': 'kijel',
         'tiel': 'tijel', 'ses': 'sess', 'jes': 'ijess', 'nun': 'nuun', 'min': 'minn', 'ok': 'okk',
         'n': 'no', 'j': 'jo', 'k': 'ko', 'ĵ': 'żo'}  # and the letters by their Esperanto names


def respell(word):
    """One Esperanto word in Polish spelling."""
    w = word.lower()
    if '-' in w:
        return '-'.join(respell(p) for p in w.split('-'))
    if w in WORDS:
        return WORDS[w]
    vowels = [i for i, c in enumerate(w) if c in 'aeiou']
    strong = vowels[-2] if len(vowels) > 1 else -1
    out = ''
    for i, c in enumerate(w):
        before, after = w[max(0, i - 1):i], w[i + 1:i + 2]
        if c == 'i':
            hard = before in ('s', 'c', 'z')  # si, ci, zi are other sounds in Polish: sy, cy, zy
            if after and after in 'aeiou':  # two syllables: ki-o, not kjo
                out += 'yj' if hard else 'ii' if i == strong else 'ij'
            else:
                out += 'y' if hard else 'i'
        elif c == 'n' and after == 'j':
            out += 'ń'
        elif c == 's' and before == 'a' and not after and i > 1:
            out += 'ss'  # keeps the a of -as clear
        else:
            out += MAP.get(c, c)
    return out


def lower(s):
    return s.lower()


def tts(text):
    """The text as the voice is given it: the same words, in Polish spelling."""
    return WORD_RE.sub(lambda m: respell(m.group(0)), text)


def word_ends(text):
    """Where each word ends in the text (character index after its last letter)."""
    return {m.end() for m in WORD_RE.finditer(text)}


def count_words(piece):
    """How many pronunciation-guide units a piece of text has (app/lang.js: romUnit)."""
    return max(1, len([u for u in UNIT_RE.findall(piece) if WORD_RE.search(u)]))


def word_key(text, start, end):
    """The key of a word's own recording and meaning, as app/lang.js: wordKey makes it."""
    w = re.sub(f'[^{LETTERS}]', '', text[start:end]).strip("-'’")
    first = re.search(f'[{_L}]', text[start:end])
    before = re.sub(r'[\s"“”\'’()—–-]+$', '', text[:start + (first.start() if first else 0)])
    starts = not before or before[-1] in '.!?…:'
    if starts and re.match('[A-ZĈĜĤĴŜŬ]', w) and lower(w) not in NAMES and not re.fullmatch('[A-ZĈĜĤĴŜŬ]{2,}', w):
        return lower(w[:1]) + w[1:]
    return w
