// Hindu tools and the tools of other religions. Names only: the code is in the faith tools and lib/qubit.
export const WORLD_SUBS = [
  ["hindu", "hn-pray", "Prayer and chanting", "Chalisa, mantras, a japa counter and Om", "bell"],
  ["hindu", "hn-learn", "Learn", "The Gita, the gods, the sanskars and quizzes", "book"],
  ["hindu", "hn-days", "Dates, puja and names", "Tithi birthdays, puja lists, fasts and names", "calendar"],
  ["religions", "rl-all", "All faiths", "One calendar, greetings and good manners", "globe"],
  ["religions", "rl-christian", "Christian", "Holy days, Bible plans, verses and the rosary", "book"],
  ["religions", "rl-sikh", "Sikh", "The Gurus, Mool Mantar and the Nanakshahi calendar", "flag"],
  ["religions", "rl-jain", "Jain", "Pachkhan times, fasting days and the Navkar mantra", "sparkles"],
  ["religions", "rl-buddhist", "Buddhist", "Holy days, a mala, the path and meditation", "compass"],
  ["religions", "rl-jewish", "Jewish", "Hebrew dates, holidays and Shabbat times", "star"],
].map(([cat, id, label, about, icon]) => ({ id, cat, label, about, icon }));

// > category | heading | colour starts a group; then id | name | about | icon | keywords
const LIST = `
> hindu | hn-pray | #c2410c
hanuman-chalisa | Hanuman Chalisa with meaning | All verses in Hindi with English meaning, and a mode to read along. | bookOpen | hanuman chalisa lyrics hindi english path
mantra-jaap-counter | Mantra jaap counter | A mala of 108 beads that keeps your count. | target | japa mala counter online 108 naam jap
hindu-mantras-with-meaning | Hindu mantras with meaning | Gayatri, Mahamrityunjaya and 20 more, with sound and sense. | bell | mantra list sanskrit gayatri mantra mahamrityunjay ganesh shlok
om-chanting-timer | Om chanting timer | A deep tone for each breath and a bell at the end. | clock | aum meditation chant 136.1 hz
> hindu | hn-learn | #b45309
bhagavad-gita-verse-of-the-day | Bhagavad Gita verse of the day | A shloka each day with a plain meaning. | book | gita quotes shloka krishna geeta
bhagavad-gita-chapters-summary | Bhagavad Gita chapters | All 18 chapters in one line each. | list | geeta saar summary adhyay 18
hindu-gods-guide | Hindu gods and their mantras | 20 deities: what they stand for, vahana, day and offering. | star | hindu gods list vahana devi devta names
solah-sanskar-list | 16 sanskars | The rites of a Hindu life, from birth to the last. | list | solah sanskar shodasha samskara mundan namkaran
hindu-pilgrimage-guide | Hindu pilgrimage guide | 12 Jyotirlingas, Char Dham and more, with the best season. | compass | jyotirlinga list char dham yatra temples
ramayana-quiz | Ramayana quiz | 20 questions from Ayodhya to Lanka. | award | ramayan questions answers quiz
mahabharata-quiz | Mahabharata quiz | 20 questions from the dice game to the last journey. | award | mahabharat questions answers quiz
> hindu | hn-days | #be123c
tithi-birthday-finder | Tithi birthday and shraddh finder | Your birthday by tithi, or the shraddh date, for years ahead. | calendar | hindu birthday tithi calculator janma tithi punyatithi shradh date
puja-samagri-list | Puja samagri list | Shopping lists for eight pujas, to tick off or print. | check | pooja items list satyanarayan ganesh diwali samagri
vrat-food-guide | Vrat food guide | What to eat and leave out in each fast. | feather | navratri fasting food ekadashi vrat rules upvas
hindu-baby-name-finder | Hindu baby name finder | Search names by letter and meaning. | heart | baby names boy girl hindu sanskrit meaning
hindu-year-name-finder | Hindu year name finder | The Samvatsara of any date, with Vikram and Shaka years. | hash | samvatsar name vikram samvat kali yuga year
> religions | rl-all | #0f766e
world-religious-holidays-calendar | World religious holidays calendar | The holy days of nine faiths in one list. | globe | interfaith calendar festivals list religious holidays
religious-greetings-guide | Religious greetings guide | What to say, and how to answer. | message | eid mubarak sat sri akal shalom jai jinendra greetings
place-of-worship-etiquette | Place of worship etiquette | How to visit a temple, mosque, gurdwara or church. | users | visiting temple mosque rules dress code gurdwara
world-religions-quiz | World religions quiz | 18 questions on many faiths. | award | religion quiz questions
prayer-journal | Prayer journal | Write prayers and mark the answered ones. | penSquare | prayer diary list gratitude
> religions | rl-christian | #1d4ed8
christian-holy-days-calendar | Christian holy days calendar | Ash Wednesday, Easter, Pentecost and Advent for any year. | calendar | easter date good friday lent calendar orthodox
bible-verse-of-the-day | Bible verse of the day | A verse each day from the King James Version. | book | daily bible verse kjv scripture
bible-reading-plan-generator | Bible reading plan generator | Share the chapters over the days you have. | list | bible in a year plan reading schedule
books-of-the-bible-list | Books of the Bible | All 66 books with their chapters and groups. | layers | bible books in order list old new testament
rosary-guide | Rosary guide | Every bead with its prayer and mystery. | target | how to pray the rosary mysteries today
bible-quiz | Bible quiz | 18 questions from Genesis to Revelation. | award | bible questions answers trivia
> religions | rl-sikh | #ca8a04
nanakshahi-calendar-converter | Nanakshahi calendar converter | Any date in the Sikh calendar, with the coming days. | calendar | nanakshahi date today sangrand gurpurab sikh calendar
sikh-gurus-guide | Sikh Gurus guide | The ten Gurus and the Guru Granth Sahib. | users | ten gurus names order sikh history
mool-mantar-meaning | Mool Mantar meaning | Word by word in Gurmukhi and English. | book | ik onkar satnam karta purakh meaning
waheguru-simran-counter | Waheguru simran counter | Count your naam simran on a ring of beads. | target | naam jap mala counter sikh
> religions | rl-jain | #b45309
pachkhan-times | Pachkhan times | Navkarsi, Porsi and Chauvihar for your own place. | clock | navkarsi time today pachchakhan chauvihar sunset jain
jain-calendar | Jain calendar | Feasts and fasting tithis for any year. | calendar | jain tithi calendar atham chaudas paryushan samvatsari
navkar-mantra-counter | Navkar mantra counter | The Namokar mantra on a mala of 108. | target | namokar mantra jaap counter jain
24-tirthankaras-list | 24 Tirthankaras and symbols | All 24 with the sign that marks each. | list | jain tirthankar names symbols lanchhan
> religions | rl-buddhist | #a16207
buddhist-holy-days-calendar | Buddhist holy days calendar | Vesak, Asalha and all Uposatha days. | calendar | uposatha days vesak date buddha purnima poya
buddhist-mala-counter | Buddhist mala counter | 108 beads for Om mani padme hum or your breath. | target | mala beads counter mantra
meditation-bell-timer | Meditation bell timer | A bell to begin, in between and at the end. | bell | meditation timer online mindfulness bell zen
eightfold-path-guide | Noble Eightfold Path guide | Eight parts, each with one thing to try today. | compass | eightfold path buddhism explained
> religions | rl-jewish | #0369a1
hebrew-date-converter | Hebrew date converter | Any date in the Jewish calendar, in Hebrew letters too. | switch | hebrew calendar jewish date today
jewish-holidays-calendar | Jewish holidays calendar | Rosh Hashanah, Passover, Hanukkah and more for any year. | calendar | jewish holidays dates yom kippur
yahrzeit-hebrew-birthday-calculator | Yahrzeit and Hebrew birthday calculator | The Hebrew anniversary for the coming years. | flame | yahrzeit date jewish birthday
shabbat-times | Shabbat times | Candle lighting and the end of Shabbat in your city. | clock | candle lighting times havdalah
> islamic | - | #047857
99-names-of-allah | 99 names of Allah | Asma ul Husna in Arabic with meaning. | star | asmaul husna 99 names allah meaning
daily-duas | Daily duas | Short prayers for the day in Arabic, English letters and meaning. | book | dua before eating sleeping travel dua list
salah-rakat-guide | Salah rakat guide | How many units each prayer has. | list | namaz rakat chart fajr zuhr asr
islamic-holidays-calendar | Islamic holidays calendar | Ramadan, both Eids and Ashura for any year. | calendar | eid date ramadan start islamic calendar
`;
const all = []; let at = null;
for (const l of LIST.trim().split("\n")) {
  const p = l.split(" | ");
  if (l[0] === ">") { at = [p[0].slice(2), p[1], p[2]]; continue; }
  const [id, name, about, icon, keywords] = p;
  all.push({ id, cat: at[0], ...(at[1] === "-" ? {} : { sub: at[1] }), name, about, icon, tone: at[2], keywords });
}
export const WORLD_TOOLS = all;
export const worldIds = (sub) => all.filter((t) => t.sub === sub || t.cat === sub).map((t) => t.id);
