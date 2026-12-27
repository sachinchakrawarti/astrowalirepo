// Search copy for the Hindu tools and the tools of other religions.
import { WORLD_TOOLS } from "../qubit-tools-world.js";

// id | end of the title | question | answer
const COPY = `
hanuman-chalisa | Hindi text and English meaning | How many verses are there? | Forty chaupais, which give it its name, with dohas at the start and the end.
mantra-jaap-counter | a mala of 108 beads | Why 108? | It is a holy number in Hindu, Jain and Buddhist tradition, and there are many explanations for it.
hindu-mantras-with-meaning | Sanskrit, sound and sense | Must the sound be perfect? | Try to say it clearly. Tradition values care and attention, and a teacher helps with the rest.
om-chanting-timer | one Om with every breath | Which tone is it? | About 136 hertz, which many teachers use for Om.
bhagavad-gita-verse-of-the-day | a shloka and its meaning | Whose translation is it? | Our own plain words. For study, read a full edition with a commentary.
bhagavad-gita-chapters-summary | 18 chapters, one line each | How many verses are there? | 700 in most editions. Some count 701, with one more in chapter 13.
hindu-gods-guide | vahana, day and mantra | Why are there so many? | Many Hindus see them as faces of one reality.
solah-sanskar-list | from birth to the last rites | Are all sixteen kept today? | Rarely. Naming, first food, first haircut, thread, wedding and last rites are the most common.
hindu-pilgrimage-guide | Jyotirlingas and Char Dham | When is Kedarnath open? | From about May to the end of October. The exact days are fixed each year.
ramayana-quiz | how well do you know the story? | Which telling is it based on? | Mostly on Valmiki's Ramayana. Other tellings differ in details.
mahabharata-quiz | from the dice game to the heavens | How long is the epic? | About 100,000 verses, the longest poem in the world.
tithi-birthday-finder | dates for the years ahead | Why does the date move? | A lunar year is about 11 days shorter than a solar one, and an extra month sets it right every few years.
puja-samagri-list | eight pujas to tick off | Is the list complete? | It holds the common things. Show it to your priest, because customs differ.
vrat-food-guide | what to eat in each fast | Who should not fast? | Children, those who are pregnant, and people with diabetes or on daily medicine should ask a doctor first.
hindu-baby-name-finder | by letter and meaning | How do I find the lucky letter? | It comes from the birth star. The nakshatra calculator shows it.
hindu-year-name-finder | the 60 Samvatsaras | Why is the northern name different? | The north follows Jupiter's own pace, so its count has moved ahead over the centuries.
world-religious-holidays-calendar | nine faiths in one year | Are the Eid dates certain? | They are worked out ahead. The sighting of the Moon can move them by a day.
religious-greetings-guide | what to say and how to answer | May I use a greeting of another faith? | Yes, said with respect it is almost always welcome.
place-of-worship-etiquette | how to be a good guest | What works everywhere? | Modest clothes, a quiet phone, and shoes that come off easily.
world-religions-quiz | 18 questions on many faiths | Is it neutral? | It asks for facts, such as names, books and days, and takes no side.
prayer-journal | write, keep and look back | Who can read it? | Only people who use the same browser on the same device.
christian-holy-days-calendar | Easter and all moving days | Why does Easter move? | It is the first Sunday after the first full Moon of spring, by church tables.
bible-verse-of-the-day | King James Version | Why the old English? | This version is from 1611 and its sound is loved by many. Newer ones are easier to read.
bible-reading-plan-generator | in a year or your own time | How long does a year plan take? | Three to four chapters a day, which is about 15 minutes.
books-of-the-bible-list | 66 books and 1,189 chapters | Why do Catholic Bibles have more? | They hold seven more books of the Old Testament, from the Greek Bible.
rosary-guide | each bead, prayer and mystery | Which mysteries are for today? | They follow the weekday, and the page picks them for you.
bible-quiz | from Genesis to Revelation | Which Bible is it based on? | On stories that are the same in all of them.
nanakshahi-calendar-converter | today's Sikh date | Why do gurdwaras differ? | Some use the fixed calendar of 2003 and some the later form that moves with the Moon.
sikh-gurus-guide | from Guru Nanak to the Granth | Who is the Guru today? | The Guru Granth Sahib, since 1708.
mool-mantar-meaning | word by word | Where does it stand? | At the very beginning of the Guru Granth Sahib.
waheguru-simran-counter | 108 beads for naam simran | Do Sikhs need a mala? | No. It is only a help. Remembering the name is what counts.
pachkhan-times | Navkarsi to Chauvihar | How is Navkarsi worked out? | It is 48 minutes after sunrise at your place.
jain-calendar | feasts, Atham and Chaudas | Is it for Shvetambara or Digambara? | Both. The feasts of each are marked.
navkar-mantra-counter | Namokar on 108 beads | Whom does the mantra name? | No single person. It bows to five kinds of worthy beings.
24-tirthankaras-list | names and symbols | Who was the first? | Rishabhanatha, also called Adinatha.
buddhist-holy-days-calendar | Vesak and Uposatha days | Why do countries differ? | They follow lunar calendars that add the extra month at different times.
buddhist-mala-counter | 108 beads or breaths | How do I use a mala? | One bead for each mantra or breath, and turn round at the large bead.
meditation-bell-timer | begin, pause and end | How long should I sit? | Five to ten minutes each day helps more than an hour once a month.
eightfold-path-guide | eight parts for daily life | Must I follow them in order? | No. They grow together.
hebrew-date-converter | today's Jewish date | When does the day change? | At sunset, not at midnight.
jewish-holidays-calendar | Rosh Hashanah to Tisha B'Av | Why do they move? | The Hebrew calendar follows the Moon and adds a month in 7 of 19 years.
yahrzeit-hebrew-birthday-calculator | dates for years ahead | What about Adar? | In a leap year this page uses Adar II. Ask your rabbi, because customs differ.
shabbat-times | candles and havdalah in your city | How many minutes before sunset? | 18 is the most common custom, and 40 in Jerusalem.
99-names-of-allah | Arabic and meaning | Where do they come from? | From the Quran and the tradition of the Prophet. Lists differ a little.
daily-duas | Arabic, sound and meaning | Must I say them in Arabic? | Personal prayers can be said in any language.
salah-rakat-guide | sunnah, fard and witr | Is it the same in every school? | The fard units are. Sunnah units are counted differently in some schools.
islamic-holidays-calendar | Ramadan and both Eids | Why can Eid be a day later? | Many countries wait until the new Moon has been seen.
`;
const BY = Object.fromEntries(COPY.trim().split("\n").map((l) => { const [id, tail, q, a] = l.split(" | "); return [id, { tail, q, a }]; }));
const HERE = ["Do I need to install anything?", "No. It runs right here on the page."];
const STEPS = {
  quiz: ["Choose 10 questions or all of them.", "Pick an answer and read why.", "See your score and go over the mistakes."],
  list: ["Look through the list or search it.", "Choose a group to see less.", "Copy what you need."],
  spec: ["Pick a date, a year or a place.", "Read the answer and the table.", "Save the table, or add the days to your calendar."],
  beads: ["Choose what you repeat.", "Tap the ring for each bead.", "The count is kept until you start again."],
};
const OWN = {
  "hanuman-chalisa": ["Read, or press Read along.", "Set the pace and the size of the letters.", "Switch the English meaning on or off."],
  "om-chanting-timer": ["Choose the minutes and the length of one Om.", "Press Begin and chant with the tone.", "A bell tells you when the time is up."],
  "meditation-bell-timer": ["Choose the minutes.", "Add a bell in between if you like.", "Press Begin and sit."],
  "puja-samagri-list": ["Choose the puja.", "Tick what you have and add your own things.", "Copy or print the list."],
  "prayer-journal": ["Choose a kind.", "Write your prayer and keep it.", "Mark it when it is answered."],
  "rosary-guide": ["Look at the mysteries of today.", "Press Next after each prayer.", "The ring shows where you are."],
  "bhagavad-gita-verse-of-the-day": ["Read the verse of the day.", "Go on to another one if you like.", "Copy or share it."],
  "bible-verse-of-the-day": ["Read the verse of the day.", "Look through the others.", "Copy or share it."],
};
const LISTS = "hindu-mantras-with-meaning bhagavad-gita-chapters-summary hindu-gods-guide solah-sanskar-list hindu-pilgrimage-guide religious-greetings-guide place-of-worship-etiquette sikh-gurus-guide mool-mantar-meaning 24-tirthankaras-list eightfold-path-guide 99-names-of-allah daily-duas salah-rakat-guide".split(" ");
const kind = (t) => (/-quiz$/.test(t.id) ? "quiz" : LISTS.includes(t.id) ? "list" : /-counter$/.test(t.id) ? "beads" : "spec");
function copy(t) {
  const c = BY[t.id], steps = OWN[t.id] || STEPS[kind(t)];
  return { title: `${t.name}: ${c.tail}`, steps, faq: [[c.q, c.a], t.id === "prayer-journal" ? ["Can I keep a copy?", "Yes. Copy everything and paste it where you like."] : HERE] };
}
export const WORLD_SEO = Object.fromEntries(WORLD_TOOLS.map((t) => [t.id, copy(t)]));
