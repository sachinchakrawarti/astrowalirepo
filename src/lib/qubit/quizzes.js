// Quizzes with four answers. One question on each line: question | right answer | wrong | wrong | wrong | why
const read = (s) => s.trim().split("\n").map((l) => { const [q, right, a, b, c, why] = l.split(" | "); return { q, right, options: [right, a, b, c], why }; });
export const QUIZZES = {
  "ramayana-quiz": { list: read(`
Who is the author of the Sanskrit Ramayana? | Valmiki | Vyasa | Kalidasa | Tulsidas | Valmiki is called the first poet. Tulsidas retold the story in Awadhi as the Ramcharitmanas.
Which city did Rama's father rule? | Ayodhya | Mithila | Lanka | Kishkindha | Dasharatha ruled Kosala from Ayodhya, on the river Sarayu.
How long was Rama's exile? | 14 years | 12 years | 13 years | 7 years | The Pandavas of the Mahabharata had 12 years and one more in hiding.
Who asked for Rama's exile? | Kaikeyi | Kausalya | Sumitra | Urmila | She used two boons that Dasharatha had promised her, after Manthara talked her into it.
Whose bow did Rama break to marry Sita? | Shiva's | Vishnu's | Indra's | Agni's | King Janaka kept the bow, called Pinaka.
Who was Sita's father? | Janaka | Dasharatha | Kushadhvaja | Vishvamitra | Janaka of Mithila found her in a furrow while he ploughed.
Who drew Sita away from the hut in the form of a golden deer? | Maricha | Khara | Kumbhakarna | Subahu | Maricha was an uncle of Ravana and could change his shape.
Which bird fought Ravana to save Sita? | Jatayu | Garuda | Sampati | Hamsa | Jatayu told Rama which way Ravana had gone, and died in his arms.
Who was the king of the monkeys that Rama helped to the throne? | Sugriva | Vali | Angada | Nala | Rama killed his brother Vali, and Sugriva sent out search parties for Sita.
How did Hanuman get to Lanka? | He leapt over the sea | He built a boat | He walked over the bridge | He flew on Pushpaka | The bridge was built later, by Nala and Nila.
In which garden was Sita held? | Ashoka Vatika | Nandana | Panchavati | Madhuvan | Hanuman found her there and gave her Rama's ring.
Who planned the bridge to Lanka? | Nala | Jambavan | Angada | Vibhishana | Nala was the son of the divine builder Vishvakarma.
Which herb did Hanuman bring to save Lakshmana? | Sanjeevani | Tulsi | Brahmi | Neem | He could not tell which plant it was, so he brought the whole mountain.
Which brother of Ravana joined Rama? | Vibhishana | Kumbhakarna | Khara | Ahiravana | He became king of Lanka after the war.
Which brother of Ravana slept for months at a time? | Kumbhakarna | Vibhishana | Dushana | Kubera | He was woken for the war.
Who was the eldest son of Ravana, also called Indrajit? | Meghanada | Akshayakumara | Atikaya | Prahasta | He won the name Indrajit after he had beaten Indra.
Who ruled Ayodhya in Rama's name while he was away? | Bharata | Shatrughna | Lakshmana | Sumantra | He put Rama's sandals on the throne and lived like a hermit.
What are the names of Rama's twin sons? | Lava and Kusha | Nakula and Sahadeva | Nala and Nila | Angada and Chandraketu | They grew up in Valmiki's hermitage and learned the Ramayana by heart.
Which day marks Rama's victory over Ravana? | Dussehra | Diwali | Ram Navami | Holi | Diwali marks his return to Ayodhya, and Ram Navami his birth.
What are the seven parts of the Ramayana called? | Kandas | Parvas | Mandalas | Skandhas | The fifth, Sundara Kanda, tells of Hanuman's visit to Lanka.`) },
  "mahabharata-quiz": { list: read(`
Who, by tradition, composed the Mahabharata? | Vyasa | Valmiki | Panini | Shuka | The story says that Ganesha wrote it down as Vyasa spoke.
How many days did the war last? | 18 | 14 | 21 | 10 | The epic also has 18 books, and the Gita 18 chapters.
Where was the war fought? | Kurukshetra | Hastinapur | Indraprastha | Panchala | It lies in Haryana today.
Who taught archery to the Pandavas and Kauravas? | Drona | Kripa | Bhishma | Parashurama | Drona asked for Drupada's defeat as his fee.
Which Pandava was the son of the wind god? | Bhima | Arjuna | Nakula | Yudhishthira | So he and Hanuman are brothers.
Who was Karna's mother? | Kunti | Radha | Gandhari | Madri | Radha brought him up, so he is called Radheya.
Who drove Arjuna's chariot? | Krishna | Shalya | Sanjaya | Satyaki | He had promised not to take up arms himself.
Who told the blind king what happened in the war? | Sanjaya | Vidura | Vyasa | Kripa | Vyasa gave him the power to see it from afar.
How did Arjuna win Draupadi's hand? | He hit the eye of a fish while looking at its reflection | He broke a bow | He won a dice game | He fought a lion | Later tellings have him look into water or oil.
What did Yudhishthira lose in the dice game? | His kingdom, his brothers, himself and Draupadi | Only his gold | Only his army | Nothing | Shakuni threw the dice for Duryodhana.
Who had the boon to choose the time of his own death? | Bhishma | Drona | Karna | Ashwatthama | He lay on a bed of arrows until the Sun turned north.
Which battle formation did Abhimanyu enter without knowing the way out? | Chakravyuha | Garuda vyuha | Makara vyuha | Vajra vyuha | He had heard only half of it in his mother's womb.
Who was the eldest of the 100 Kaurava brothers? | Duryodhana | Dushasana | Vikarna | Yuyutsu | He and Bhima both fought with the mace.
What did Gandhari do when she married Dhritarashtra? | She covered her eyes | She cut her hair | She gave up food | She went to the forest | She did not want to see more than her blind husband.
What was the name of Arjuna's bow? | Gandiva | Pinaka | Sharanga | Vijaya | Pinaka is Shiva's bow, Sharanga is Vishnu's and Vijaya was Karna's.
Where did the Pandavas spend their year in hiding? | At the court of King Virata | In Dwarka | In Panchala | In Lanka | Bhima worked as a cook and Arjuna as a dance teacher.
What was Karna born with? | Armour and earrings | A bow and arrows | A crown | A sword | Indra came as a beggar and asked for them.
Which elephant's death was used to trick Drona? | Ashwatthama | Airavata | Gajendra | Bhagadatta | Drona's son had the same name, and Drona put down his weapons in grief.
Who followed Yudhishthira on his last journey to the Himalayas? | A dog | A horse | An eagle | A deer | It was the god Dharma, who tested him.
Who became king after the Pandavas? | Parikshit | Janamejaya | Abhimanyu | Yuyutsu | He was the grandson of Arjuna.`) },
  "bible-quiz": { list: read(`
How many books are in the Protestant Bible? | 66 | 73 | 27 | 39 | Catholic Bibles have 73. The New Testament has 27 in both.
Who built the ark? | Noah | Moses | Abraham | David | The rain lasted forty days and forty nights.
Who led Israel out of Egypt? | Moses | Joshua | Aaron | Joseph | Joshua led them into the land after his death.
On which mountain did Moses receive the Ten Commandments? | Sinai | Ararat | Zion | Carmel | It is also called Horeb.
Whom did David defeat with a sling? | Goliath | Samson | Saul | Absalom | David was still a shepherd boy.
Which king was known for his wisdom? | Solomon | Saul | Ahab | Herod | He asked God for wisdom instead of riches.
Who was swallowed by a great fish? | Jonah | Job | Elijah | Peter | He was on the run from his task in Nineveh.
Where was Jesus born? | Bethlehem | Nazareth | Jerusalem | Capernaum | He grew up in Nazareth.
Who baptised Jesus? | John the Baptist | Peter | Paul | James | It happened in the river Jordan.
What was Jesus's first miracle in the Gospel of John? | Turning water into wine | Walking on water | Healing a blind man | Feeding five thousand | It was at a wedding in Cana.
How many disciples did Jesus choose? | Twelve | Ten | Seven | Forty | The number recalls the twelve tribes of Israel.
Who denied Jesus three times before the cock crowed? | Peter | Judas | Thomas | John | Jesus forgave him, and he became a leader of the first church.
Who sold Jesus for thirty pieces of silver? | Judas Iscariot | Pilate | Barabbas | Caiaphas | He pointed him out with a kiss.
Which Gospel comes first in the New Testament? | Matthew | Mark | Luke | John | Mark is thought to be the oldest.
Which is the longest book of the Bible by chapters? | Psalms | Isaiah | Genesis | Jeremiah | It has 150 psalms.
What is the last book of the Bible? | Revelation | Jude | Acts | Malachi | It tells of visions seen on the island of Patmos.
Who wrote many letters to young churches? | Paul | Matthew | Luke | Barnabas | He had first hunted down Christians, under the name Saul.
What do Christians remember at Pentecost? | The coming of the Holy Spirit | The birth of Jesus | The flight from Egypt | The last supper | It is fifty days after Easter, counting both Sundays.`) },
  "world-religions-quiz": { list: read(`
What is the holy book of the Sikhs? | Guru Granth Sahib | Tripitaka | Agamas | Torah | It is treated as a living Guru.
Who founded Sikhism? | Guru Nanak | Guru Gobind Singh | Guru Arjan | Kabir | He was born in 1469 at Talwandi, now Nankana Sahib in Pakistan.
What is the kitchen that feeds everyone at a gurdwara called? | Langar | Seva | Kirtan | Nishan | People of all backgrounds sit in one row and eat the same food.
How many pillars does Islam have? | Five | Four | Six | Seven | Faith, prayer, zakat, fasting and the pilgrimage.
In which direction do Muslims pray? | Towards the Kaaba in Mecca | Towards Medina | Towards the east | Towards Jerusalem | It is called the qibla. In the first years it was Jerusalem.
In which month do Muslims fast? | Ramadan | Muharram | Shawwal | Rajab | Eid al-Fitr follows on the first of Shawwal.
Where did the Buddha reach enlightenment? | Bodh Gaya | Lumbini | Sarnath | Kushinagar | He was born at Lumbini, first taught at Sarnath and died at Kushinagar.
What is the first of the Four Noble Truths? | Life holds suffering | All is one | Do no harm | Speak the truth | The other three name its cause, its end and the path to that end.
Who is the 24th Tirthankara of the Jains? | Mahavira | Parshvanatha | Rishabhanatha | Neminatha | Rishabhanatha was the first.
What is the first vow of the Jains? | Ahimsa, no harm to living beings | Silence | Pilgrimage | Fasting on Sundays | That is why many Jains do not eat root vegetables.
On which evening does the Jewish Sabbath begin? | Friday | Saturday | Sunday | Thursday | It lasts from sunset on Friday to nightfall on Saturday.
Which festival remembers the exodus from Egypt? | Passover | Hanukkah | Purim | Sukkot | Unleavened bread recalls that there was no time to let the dough rise.
What is the oldest Veda? | Rigveda | Samaveda | Yajurveda | Atharvaveda | It holds over a thousand hymns.
What do Hindus call the cycle of birth and death? | Samsara | Dharma | Artha | Yajna | Release from it is moksha.
What does the word Islam mean? | Submission to God | Holy book | Desert | Pilgrim | It shares its root with salam, peace.
Which religion keeps a sacred fire in its temples? | Zoroastrianism | Shinto | Sikhism | Judaism | The fire at Udvada in Gujarat is said to have burned for over a thousand years.
Which religion has shrines with a torii gate? | Shinto | Buddhism | Taoism | Confucianism | The gate marks the way from the everyday to the sacred.
Which temple in Delhi is shaped like a lotus and open to all faiths? | The Baha'i House of Worship | Akshardham | Birla Mandir | Bangla Sahib | It opened in 1986 and has 27 marble petals.`) },
};
