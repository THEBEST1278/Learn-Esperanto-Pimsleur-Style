// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Esperanto, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
// node tools/check_course.js checks these too.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S("greetings", ["Mia nomo estas Elza.", "My name is Elza."], ["Mi fartas bone, dankon.", "I'm fine, thank you."], ["Bonan matenon, kiel vi fartas?", "Good morning, how are you?"], ["Bonan nokton, ĝis!", "Good night, see you!"]),
  S("getting-by", ["Pardonu, mi ne scias.", "Excuse me, I don't know."], ["Ĉu vi komprenas la anglan?", "Do you understand English?"], ["Ankoraŭ unu fojon, pli malrapide.", "Once more, more slowly."], ["Mi scias, kion tio signifas.", "I know what that means."]),
  S("numbers", ["Dudek kvar.", "Twenty-four."], ["Tridek ok.", "Thirty-eight."], ["Mi havas kvindek jarojn.", "I'm fifty years old."], ["Mil ducent.", "One thousand two hundred."]),
  S("money", ["Kiom kostas la kafo?", "How much is the coffee?"], ["Ĝi estas tre multekosta.", "It's very expensive."], ["Mi ne havas karton.", "I don't have a card."], ["Mi pagas kontante.", "I'm paying cash."]),
  S("want-have-can", ["Mi ne volas teon.", "I don't want tea."], ["Mi ne havas tempon por kafo.", "I don't have time for coffee."], ["Ĉu mi povas havi akvon?", "Can I have some water?"], ["Ĉu vi devas iri?", "Do you have to go?"]),
  S("question-words", ["Kiu estas tie?", "Who is there?"], ["Kiam vi iras hejmen?", "When are you going home?"], ["Kial vi ne scias?", "Why don't you know?"], ["De kie estas Elza?", "Where is Elza from?"]),
  S("cafe", ["Du kafojn, mi petas.", "Two coffees, please."], ["Teon kun lakto kaj sen sukero.", "Tea with milk and without sugar."], ["Ankoraŭ unu bieron.", "One more beer."], ["Tablon por tri, mi petas.", "A table for three, please."]),
  S("food", ["Mi ne manĝas fiŝon.", "I don't eat fish."], ["Mi ŝatas supon.", "I like soup."], ["Ĉu vi havas legomojn?", "Do you have vegetables?"], ["Pano kaj fromaĝo.", "Bread and cheese."]),
  S("market", ["Kiom kostas ĉi tiu?", "How much is this one?"], ["Ĉu vi havas pli malgrandan?", "Do you have a smaller one?"], ["Duonan kilogramon da tomatoj, mi petas.", "Half a kilo of tomatoes, please."], ["La librovendejo estas fermita.", "The bookshop is closed."]),
  S("directions", ["La banko estas dekstre.", "The bank is on the right."], ["Ĉu la hotelo estas malproksime?", "Is the hotel far?"], ["Iru rekte kaj poste dekstren.", "Go straight on and then right."], ["La preĝejo estas kontraŭ la stacidomo.", "The church is opposite the station."]),
  S("transport", ["Kiam foriras la trajno al Parizo?", "When does the train to Paris leave?"], ["Tri biletojn, mi petas.", "Three tickets, please."], ["La trajno malfruas.", "The train is late."], ["Ni iras piede.", "We're going on foot."]),
  S("airport", ["Kie estas mia valizo?", "Where is my suitcase?"], ["Mi restos unu semajnon.", "I'm staying one week."], ["Mi estas ĉi tie kun mia familio.", "I'm here with my family."], ["Mia flugo estas je la oka.", "My flight is at eight."]),
  S("hotel", ["Ĉambron por du noktoj, mi petas.", "A room for two nights, please."], ["Kie estas mia ŝlosilo?", "Where is my key?"], ["La lifto ne funkcias.", "The lift isn't working."], ["Kiam estas la matenmanĝo?", "When is breakfast?"]),
  S("about-you", ["Mi loĝas en Parizo.", "I live in Paris."], ["Mia edzo estas instruisto.", "My husband is a teacher."], ["Ĉu vi lernas Esperanton?", "Are you learning Esperanto?"], ["Mia fratino loĝas en Londono.", "My sister lives in London."]),
  S("family", ["Mia frato havas du infanojn.", "My brother has two children."], ["Jen mia avo.", "This is my grandfather."], ["Ĉu vi havas fratinon?", "Do you have a sister?"], ["Mia patrino estas el Varsovio.", "My mother is from Warsaw."]),
  S("free-time", ["Ĉu vi scipovas kuiri?", "Can you cook?"], ["Mi ludas piedpilkon dimanĉe.", "I play football on Sundays."], ["Mi ŝatas naĝi.", "I like swimming."], ["Ni iru al la plaĝo morgaŭ!", "Let's go to the beach tomorrow!"]),
  S("days", ["Morgaŭ estas sabato.", "Tomorrow is Saturday."], ["Lunde mi laboras.", "On Monday I work."], ["Hieraŭ estis dimanĉo.", "Yesterday was Sunday."], ["Ĝis vendredo!", "See you on Friday!"]),
  S("telling-time", ["Estas la kvina.", "It's five o'clock."], ["La filmo estas je la oka.", "The film is at eight."], ["Mi venos post dudek minutoj.", "I'm coming in twenty minutes."], ["La unua kaj duono.", "Half past one."]),
  S("weather", ["Morgaŭ la vetero estos bela.", "Tomorrow the weather will be nice."], ["Hodiaŭ ne neĝas.", "It isn't snowing today."], ["Vintre estas malvarme ĉi tie.", "In winter it's cold here."], ["Kie estas mia ombrelo?", "Where is my umbrella?"]),
  S("feelings", ["Kial vi estas malĝoja?", "Why are you sad?"], ["Mi estas tre laca hodiaŭ.", "I'm very tired today."], ["Ĉu vi timas?", "Are you scared?"], ["Vi ĉiuj mankas al mi.", "I miss you all."]),
  S("health", ["Ĉu via kapo doloras?", "Does your head hurt?"], ["Mia mano doloras.", "My hand hurts."], ["Mi bezonas ripozi.", "I need to rest."], ["Hodiaŭ mi fartas pli bone.", "I'm better today."]),
  S("phone", ["Voku min morgaŭ.", "Call me tomorrow."], ["Sendu al mi mesaĝon.", "Send me a message."], ["Kie estas mia telefono?", "Where is my phone?"], ["Maria ne estas hejme.", "Maria is not at home."]),
  S("city", ["Ĉu estas malsanulejo ĉi tie?", "Is there a hospital here?"], ["Varsovio estas bela urbo.", "Warsaw is a beautiful city."], ["Unu bileton por la muzeo, mi petas.", "One ticket for the museum, please."], ["La ponto estas proksime.", "The bridge is near."]),
  S("faith", ["Mi legas la Biblion ĉiutage.", "I read the Bible every day."], ["Dio estas amo.", "God is love."], ["Ni preĝas kune.", "We pray together."], ["Feliĉan Kristnaskon al la tuta familio!", "Merry Christmas to the whole family!"]),
  S("reactions", ["Mi pensas, ke ne.", "I don't think so."], ["Tio estas mirinda ideo!", "That's a wonderful idea!"], ["Eble vi pravas.", "Maybe you're right."], ["Ĉu vi vere ne scias?", "You really don't know?"]),
  S("home", ["Panjo estas en la kuirejo.", "Mum is in the kitchen."], ["Ĉu vi volas pli da teo?", "Do you want more tea?"], ["La manĝo estis bonega.", "The food was excellent."], ["Kie estas la lumo?", "Where is the light?"]),
  S("problems", ["La telefono ne funkcias.", "The phone isn't working."], ["Mi perdis mian ŝlosilon.", "I've lost my key."], ["Helpu min, mi petas.", "Help me, please."], ["Voku la policon!", "Call the police!"]),
  S("opinions", ["Tio ne estas tre grava.", "It isn't very important."], ["Esperanto ne estas malfacila.", "Esperanto isn't difficult."], ["Mi pensas, ke tio estas vera.", "I think it's true."], ["Laŭ mi, vi pravas.", "In my opinion, you're right."]),
  S("work", ["Mia estro estas el Usono.", "My boss is from the United States."], ["Morgaŭ mi ne laboras.", "I'm not working tomorrow."], ["La kunveno estas je la deka.", "The meeting is at ten."], ["Mi bezonas novan komputilon.", "I need a new computer."]),
  S("describing", ["Ĉu vi havas novan aŭton?", "Do you have a new car?"], ["La akvo estas malvarma.", "The water is cold."], ["La kastelo estas tre malnova.", "The castle is very old."], ["Mi ŝatas bluan koloron.", "I like the colour blue."]),
  S("past", ["Hieraŭ pluvis.", "It rained yesterday."], ["Kie vi estis?", "Where were you?"], ["Mi vidis la maron.", "I saw the sea."], ["Pasintjare mi laboris en Parizo.", "Last year I worked in Paris."]),
  S("future", ["Morgaŭ mi laboros.", "I'll be working tomorrow."], ["Venontjare mi vojaĝos al Italio.", "Next year I'm travelling to Italy."], ["Ĉu vi venos dimanĉe?", "Will you come on Sunday?"], ["Ni atendos ĉi tie.", "We'll wait here."]),
  S("doing-now", ["Mi trinkas kafon.", "I'm drinking coffee."], ["La infanoj dormas.", "The children are sleeping."], ["Kion vi legas?", "What are you reading?"], ["Mi ne povas paroli nun.", "I can't talk now."]),
  S("comparing", ["Ĉi tiu kafo estas pli bona.", "This coffee is better."], ["Mia frato estas pli alta ol paĉjo.", "My brother is taller than dad."], ["La trajno estas pli rapida ol la buso.", "The train is faster than the bus."], ["Kie estas la plej bona biero?", "Where is the best beer?"]),
  S("connectors", ["Mi volas veni, sed mi ne havas tempon.", "I want to come, but I have no time."], ["Mi malsatas kaj soifas.", "I'm hungry and thirsty."], ["Se vi havas tempon, voku min.", "If you have time, call me."], ["Mi ne venos, ĉar pluvas.", "I won't come, because it's raining."]),
  S("story", ["Iun tagon mi iros al Italio.", "One day I'll go to Italy."], ["Fine ĉio estis bona.", "In the end everything was good."], ["Post tio ni iris hejmen.", "After that we went home."], ["Tio estas longa historio.", "That's a long story."]),
  S("congress", ["Mia amiko estas esperantisto.", "My friend is an Esperantist."], ["Ni ĉiuj parolas Esperanton.", "We all speak Esperanto."], ["La kongreso estos en Italio.", "The congress will be in Italy."], ["Mi lernis multajn novajn vortojn.", "I learned a lot of new words."]),
];
for (const set of window.SENTENCES) for (const it of set.items) it[1] = window.LANG.romanize(it[0]);
})();
