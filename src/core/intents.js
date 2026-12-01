// Lowercase, strip accents (ö -> o, é -> e), remove punctuation.
export const norm = (s = '') =>
  String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();

// Whole-word / whole-phrase match, so "hi" does not match "hiking".
const has = (n, phrase) => ` ${n} `.includes(` ${norm(phrase)} `);
const hasAny = (n, words) => words.some((w) => has(n, w));

const LANG_NAMES = {
  english: 'en', kiswahili: 'sw', swahili: 'sw',
  deutsch: 'de', german: 'de', francais: 'fr', french: 'fr',
};

// Order matters when a message hits several categories.
const CATEGORIES = [
  { name: 'accommodation', words: ['hotel', 'hotels', 'hoteli', 'accommodation', 'stay', 'lodging', 'hostel', 'resort', 'guesthouse', 'malazi', 'unterkunft', 'unterkunfte', 'hebergement', 'logement'] },
  { name: 'food', words: ['food', 'restaurant', 'restaurants', 'eat', 'lunch', 'dinner', 'cafe', 'chakula', 'mkahawa', 'mikahawa', 'mgahawa', 'migahawa', 'essen', 'manger'] },
  { name: 'beach', words: ['beach', 'beaches', 'pwani', 'ufukwe', 'strand', 'plage', 'plages'] },
  { name: 'activity', words: ['activity', 'activities', 'experience', 'experiences', 'boat', 'dhow', 'snorkel', 'snorkeling', 'excursion', 'excursions', 'tour', 'tours', 'shughuli', 'mashua', 'aktivitaten', 'ausflug', 'ausfluge', 'activites'] },
  { name: 'attraction', words: ['attraction', 'attractions', 'sightseeing', 'sites', 'landmarks', 'explore', 'visit', 'vivutio', 'kivutio', 'tembelea', 'sehenswurdigkeit', 'sehenswurdigkeiten', 'visiter'] },
];

const FIELDS = [
  { name: 'hours', words: ['hours', 'open', 'opening', 'close', 'closing', 'time', 'times', 'saa', 'fungua', 'kufungua', 'offnungszeiten', 'offnungszeit', 'geoffnet', 'horaires', 'ouvert', 'ouverture', 'heures'] },
  { name: 'fees', words: ['price', 'prices', 'cost', 'fee', 'fees', 'entry', 'ticket', 'tickets', 'how much', 'bei', 'ada', 'tiketi', 'gharama', 'eintritt', 'preis', 'kosten', 'tarif', 'prix', 'billet', 'entree'] },
  { name: 'directions', words: ['directions', 'where', 'how to get', 'get there', 'located', 'location', 'address', 'wapi', 'njia', 'kufika', 'anfahrt', 'wo', 'adresse', 'ou', 'comment y aller'] },
];

const EMERGENCY = ['emergency', 'emergencies', 'police', 'hospital', 'ambulance', 'fire', 'sos', 'dharura', 'polisi', 'hospitali', 'notfall', 'notruf', 'polizei', 'krankenhaus', 'feuerwehr', 'urgence', 'urgences', 'pompiers', 'hopital'];
const GUIDE = ['guide', 'guides', 'tour guide', 'tour guides', 'mwongozo', 'waongozi', 'muongozaji', 'reisefuhrer', 'fuhrer'];
const DRIVER = ['taxi', 'taxis', 'cab', 'cabs', 'driver', 'drivers', 'tuktuk', 'tuk tuk', 'tuktuks', 'tuk tuks', 'teksi', 'dereva', 'madereva', 'fahrer', 'chauffeur', 'chauffeurs'];
const TRANSPORT = ['transport', 'transportation', 'getting around', 'taxi', 'matatu', 'boda', 'ferry', 'usafiri', 'verkehr', 'transportmittel', 'transports'];
const HELP = ['help', 'menu', 'hi', 'hello', 'hey', 'start', 'msaada', 'habari', 'jambo', 'mambo', 'karibu', 'hallo', 'hilfe', 'bonjour', 'salut', 'aide'];

// Longest matching phrase wins, so "mombasa cbd" beats a shorter overlap.
function findByPhrases(n, items, phrasesOf) {
  let best = null;
  let bestLen = 0;
  for (const item of items) {
    for (const phrase of phrasesOf(item)) {
      const p = norm(phrase);
      if (p && has(n, p) && p.length > bestLen) { best = item; bestLen = p.length; }
    }
  }
  return best;
}

export function understand(text, data) {
  const n = norm(text);
  if (!n) return { intent: 'help' };

  // 1. Language change: "LANG SW" or just "Kiswahili"
  const m = n.match(/^(lang|language|lugha|sprache|langue) (en|sw|de|fr)$/);
  if (m) return { intent: 'lang', lang: m[2] };
  if (LANG_NAMES[n]) return { intent: 'lang', lang: LANG_NAMES[n] };

  // 2. Emergency always comes first
  if (hasAny(n, EMERGENCY)) return { intent: 'emergency' };

  const category = CATEGORIES.find((c) => hasAny(n, c.words))?.name;

  const areaRow = findByPhrases(n, data.areas, (a) => [...Object.values(a.name || {}), a.slug.replace(/-/g, ' ')]);
  const area = areaRow?.slug;

  const place = findByPhrases(n, data.places, (p) => [p.name, ...(p.aliases || [])]);

  // 3. A specific place wins, unless the user named a different category
  if (place && !(category && category !== place.category)) {
    const field = FIELDS.find((f) => hasAny(n, f.words))?.name;
    return { intent: 'place', place, field };
  }

  // 4. Category, optionally narrowed by area
  if (category) return { intent: 'category', category, area };

  // 5. A specific transport mode from the database
  const mode = findByPhrases(n, data.transport, (t) => t.aliases || []);
  if (mode) return { intent: 'transport_mode', transport: mode };

  // 6. Just an area name
  if (area) return { intent: 'area', area };

  // 7. General transport and help
  if (hasAny(n, TRANSPORT)) return { intent: 'transport' };
  // 2b. Tour guides, optionally for one place ("guides at fort jesus")
  if (hasAny(n, GUIDE)) {
    const gp = findByPhrases(n, data.places, (p) => [p.name, ...(p.aliases || [])]);
    return { intent: 'guides', place: gp };
  }
  // 2c. Taxi / tuk-tuk drivers, optionally for one pick-up area ("taxi nyali")
  if (hasAny(n, DRIVER)) {
    const areaRow = findByPhrases(n, data.areas, (a) => [...Object.values(a.name || {}), a.slug.replace(/-/g, ' ')]);
    const vehicle = hasAny(n, ['tuktuk', 'tuk tuk', 'tuktuks', 'tuk tuks'])
      ? 'tuktuk'
      : hasAny(n, ['taxi', 'taxis', 'cab', 'cabs', 'teksi'])
        ? 'taxi'
        : null;
    return { intent: 'drivers', area: areaRow?.slug, vehicle };
  }
  if (hasAny(n, HELP)) return { intent: 'help' };
  if (n.startsWith('lang ')) return { intent: 'lang', lang: n.slice(5) };
  

  return { intent: 'unknown' };
}