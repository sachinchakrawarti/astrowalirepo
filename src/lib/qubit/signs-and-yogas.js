// Two old lists to look things up in: what a mole in each place is said to mean, and the yogas of a kundli.
// Tradition only, told gently.

// view | id | place | x | y | what it is said to mean. The places are on the drawing in tools/names/MoleMap.jsx (200 wide).
export const MOLES = `
face | forehead-centre | Middle of the forehead | 100 | 62 | Clear thinking and early responsibility. People come to you for advice.
face | forehead-right | Right side of the forehead | 66 | 72 | Drive and success through your own work, often helped by travel.
face | forehead-left | Left side of the forehead | 134 | 72 | Money comes and goes. Tradition advises a savings habit.
face | between-brows | Between the eyebrows | 100 | 96 | Strong will, focus and a natural way of leading.
face | right-eyebrow | Right eyebrow | 68 | 97 | Steady partnerships and a good head for plans.
face | left-eyebrow | Left eyebrow | 132 | 97 | Hard work comes first and rewards come later.
face | right-eye | Near the right eye | 50 | 116 | Honest, warm and quick to trust.
face | left-eye | Near the left eye | 150 | 116 | Deep feelings, kept private.
face | nose | On the nose | 100 | 136 | Pride, energy and a short fuse that cools quickly.
face | right-cheek | Right cheek | 58 | 150 | Care for parents and family, and a kind partner.
face | left-cheek | Left cheek | 142 | 150 | A thoughtful person who prefers a few close friends.
face | upper-lip | Above the lip | 84 | 170 | Charm, good food and good company.
face | lower-lip | Below the lip | 100 | 194 | A taste for study, stage or fine food.
face | chin | Chin | 100 | 216 | Loyal and easy to like, and happiest on the move.
face | right-ear | Right ear | 26 | 126 | Comfort in life and sound judgement.
face | left-ear | Left ear | 174 | 126 | A good listener who learns from travel.
body | neck | Neck | 100 | 78 | Patience at first, then luck that grows with age.
body | right-shoulder | Right shoulder | 62 | 98 | Courage, and the habit of finishing what is started.
body | left-shoulder | Left shoulder | 138 | 98 | Carries a lot for others. A reminder to share the load.
body | chest | Chest | 100 | 124 | Warm feelings and a generous hand.
body | right-arm | Right arm | 44 | 148 | Skilled, practical and good at winning people over.
body | left-arm | Left arm | 156 | 148 | Works quietly and prefers to be useful than famous.
body | stomach | Stomach | 100 | 172 | Fond of food and comfort. Tradition says to keep an eye on treats.
body | right-hand | Right hand | 30 | 208 | Earns well by skill and gives freely.
body | left-hand | Left hand | 170 | 208 | Careful with money, sometimes too careful.
body | waist | Waist | 100 | 200 | Family life matters most.
body | right-thigh | Right thigh | 82 | 244 | Bold, with luck in travel and marriage.
body | left-thigh | Left thigh | 118 | 244 | Artistic, and happiest with time alone.
body | right-knee | Right knee | 82 | 284 | A friendly partner and an easy way with people.
body | left-knee | Left knee | 118 | 284 | Takes chances. Tradition says to look before leaping.
body | right-foot | Right foot | 80 | 352 | Long journeys and a love of new places.
body | left-foot | Left foot | 120 | 352 | Restless, and learns by moving around.
`.trim().split("\n").map((l) => { const [view, id, place, x, y, text] = l.split(" | "); return { view, id, place, x: Number(x), y: Number(y), text }; });

// kind | name | how it forms | what it is said to give
export const YOGA_KINDS = { raja: "Success and standing", dhana: "Wealth and learning", moon: "Around the Moon", sun: "Around the Sun", care: "Yogas that ask for care" };
export const YOGA_LIST = `
raja | Gajakesari yoga | Jupiter in the 1st, 4th, 7th or 10th from the Moon. | Respect, good sense and a name that lasts.
raja | Ruchaka yoga | Mars in its own or exalted sign, in a kendra (1st, 4th, 7th or 10th house). | Courage, energy and leadership. One of the five Mahapurusha yogas.
raja | Bhadra yoga | Mercury in its own or exalted sign, in a kendra. | A quick mind, clear speech and skill in trade. A Mahapurusha yoga.
raja | Hamsa yoga | Jupiter in its own or exalted sign, in a kendra. | Wisdom, kindness and a taste for teaching. A Mahapurusha yoga.
raja | Malavya yoga | Venus in its own or exalted sign, in a kendra. | Comfort, art and a happy home. A Mahapurusha yoga.
raja | Shasha yoga | Saturn in its own or exalted sign, in a kendra. | Discipline, and authority that grows with time. A Mahapurusha yoga.
raja | Dharma Karmadhipati yoga | The lords of the 9th and 10th houses together. | Work that matches your values, and standing from it.
raja | Neecha Bhanga raja yoga | A fallen planet whose weakness is cancelled, for example by a strong lord of its sign. | A slow start that turns into strength.
raja | Harsha yoga | The lord of the 6th in the 6th, 8th or 12th house. | Winning over rivals and illness. A Viparita yoga: gain after difficulty.
raja | Sarala yoga | The lord of the 8th in the 6th, 8th or 12th house. | Calm in a crisis. A Viparita yoga.
raja | Vimala yoga | The lord of the 12th in the 6th, 8th or 12th house. | Independence and careful spending. A Viparita yoga.
raja | Parivartana yoga | Two planets in each other's signs. | The two houses help each other, for better or worse depending on which they are.
raja | Shubha Kartari yoga | Good planets in the houses on both sides of the lagna. | Support and protection from the people around you.
dhana | Dhana yoga | The lords of the 2nd and 11th joined with the lord of the 1st, 5th or 9th. | Income and savings that grow.
dhana | Lakshmi yoga | A strong lord of the 9th in a kendra or trikona, with a strong lagna lord. | Good fortune and grace.
dhana | Saraswati yoga | Jupiter, Venus and Mercury all in kendras, trikonas or the 2nd house. | Learning, writing and music.
dhana | Amala yoga | A good planet in the 10th from the lagna or the Moon. | A clean reputation and useful work.
moon | Chandra Mangala yoga | The Moon and Mars together. | Drive to earn, and strong feelings.
moon | Sunapha yoga | A planet other than the Sun in the 2nd from the Moon. | Self-made comfort.
moon | Anapha yoga | A planet other than the Sun in the 12th from the Moon. | Good health and an easy manner.
moon | Durudhara yoga | Planets other than the Sun on both sides of the Moon. | Resources, and people to share them with.
moon | Adhi yoga | Mercury, Venus and Jupiter in the 6th, 7th and 8th from the Moon. | Leadership with good manners.
sun | Budhaditya yoga | The Sun and Mercury in one sign. | A bright mind and skill with words. Very common, as the two are never far apart.
sun | Vesi yoga | A planet other than the Moon in the 2nd from the Sun. | Truthful speech and a steady temper.
sun | Vasi yoga | A planet other than the Moon in the 12th from the Sun. | Skill, generosity and a good memory.
sun | Ubhayachari yoga | Planets other than the Moon on both sides of the Sun. | Balance, and ease in public.
care | Kemadruma yoga | No planet beside the Moon, on either side. | Times of feeling alone. It has many cancellations, so check those first.
care | Kaal Sarp yoga | All seven planets between Rahu and Ketu. | Ups and downs that teach patience. The oldest texts do not mention it.
care | Guru Chandal yoga | Jupiter together with Rahu. | Questions what others take for granted. Choose teachers with care.
care | Visha yoga | The Moon together with Saturn. | A serious mind that needs rest and company.
care | Papa Kartari yoga | Hard planets in the houses on both sides of the lagna. | Pressure that calls for good limits.
`.trim().split("\n").map((l) => { const [kind, name, how, gives] = l.split(" | "); return { kind, name, how, gives }; });
