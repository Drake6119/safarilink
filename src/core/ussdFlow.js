import { getData, setLang } from '../db/queries.js';
import { sendSms } from '../services/africastalking.js';
import { createGuideRequest } from '../services/guideRequests.js';
import { createRideRequest } from '../services/rideRequests.js';
import { normalizePhone } from '../utils/phone.js';
import { allow } from '../utils/rateLimit.js';
import { clip, driverDetail, driverLabel, feesText, guideDetail, guideLabel, placeText, tr } from './formatters.js';
import { STR, U } from './i18n.js';

const LANG_KEYS = { 1: 'en', 2: 'sw', 3: 'de', 4: 'fr' };
const MAX_SCREEN = 182; // conservative USSD screen limit, including "CON "
const MAX_LIST = 7;

const LANGUAGE_SCREEN =
  'CON SafariLink\nWelcome / Karibu\n1. English\n2. Kiswahili\n3. Deutsch\n4. Francais';

// "0" means Back. Text arrives as a path like "1*1*0*2", so we collapse it to ["1","2"].
export function resolvePath(parts) {
  const stack = [];
  for (const p of parts) {
    if (p === '0') stack.pop();
    else stack.push(p);
  }
  return stack;
}

// ---------- screen helpers ----------
const numbered = (items) => items.map((x, i) => `${i + 1}. ${x}`).join('\n');
const backLine = (lang) => `\n0. ${U[lang].back}`;

const con = (body) => `CON ${clip(body, MAX_SCREEN - 4)}`;
const conBack = (body, lang) =>
  `CON ${clip(body, MAX_SCREEN - 4 - backLine(lang).length)}${backLine(lang)}`;
const invalid = (lang) => conBack(U[lang].invalid, lang);

// Which list items actually fit on the screen (long names push items off)
function fit(title, labels, lang) {
  const limit = MAX_SCREEN - 4 - backLine(lang).length;
  let shown = labels.slice(0, MAX_LIST);
  while (shown.length > 1 && `${title}\n${numbered(shown)}`.length > limit) {
    shown = shown.slice(0, -1);
  }
  return shown;
}

function menu(title, labels, lang) {
  const shown = fit(title, labels, lang);
  return conBack(`${title}\n${numbered(shown)}`, lang);
}

// Returns the 0-based index of a valid visible choice, or -1
function pick(title, labels, lang, key) {
  const shown = fit(title, labels, lang);
  const n = Number(key);
  return Number.isInteger(n) && n >= 1 && n <= shown.length ? n - 1 : -1;
}

// ---------- screens ----------
function mainMenu(lang) {
  return con(`SafariLink\n${numbered(U[lang].main)}`);
}

function placeAction(place, key, lang, phone) {
  const S = STR[lang];
  const L = U[lang];

  if (key === '1') {
    return conBack(
      `${place.name}\n` +
        `${S.hours}: ${tr(place.hours, lang) ?? S.unconfirmed}\n` +
        `${S.directions}: ${tr(place.directions, lang) ?? S.unconfirmed}`,
      lang
    );
  }

  if (key === '2') {
    const fees = feesText(place, lang, true);
    const body = fees.includes('\n') ? `${S.fees}:\n${fees}` : `${S.fees}: ${fees}`;
    return conBack(`${place.name}\n${body}`, lang);
  }

  if (key === '3') {
    const ok = allow(`ussd-sms:${normalizePhone(phone)}`, 3, 60 * 60 * 1000);
    if (!ok) return conBack(L.smsLimit, lang);
    sendSms(phone, placeText(place, lang, 'sms')).catch((e) =>
      console.error('USSD SMS failed:', e.message)
    );
    return conBack(L.smsSent, lang);
  }

  return invalid(lang);
}

// List guides, then show one guide's details
// Guide list -> guide details -> consent -> send request
async function guideFlow(guides, rest, lang, title, place, phone) {
  const S = STR[lang];
  const L = U[lang];
  if (!guides.length) return conBack(`${title}\n${S.noGuides}`, lang);

  const labels = guides.map((g) => guideLabel(g));
  if (rest.length === 0) return menu(title, labels, lang);

  const idx = pick(title, labels, lang, rest[0]);
  if (idx < 0) return invalid(lang);
  const guide = guides[idx];

  // 1) Guide details, with the option to request them
  if (rest.length === 1) {
    const option = `\n1. ${L.requestGuide}`;
    const room = MAX_SCREEN - 4 - backLine(lang).length - option.length;
    return `CON ${clip(guideDetail(guide, lang), room)}${option}${backLine(lang)}`;
  }
  if (rest[1] !== '1') return invalid(lang);

  // 2) Consent: the guide will receive the tourist's number
  if (rest.length === 2) {
    return conBack(`${L.consent.replace('{name}', guide.name)}\n1. ${L.confirmYes}`, lang);
  }
  if (rest.length > 3 || rest[2] !== '1') return invalid(lang);

  // 3) Send the request (max 3 per phone per hour)
  if (!allow(`guide-req:${normalizePhone(phone)}`, 3, 60 * 60 * 1000)) {
    return conBack(L.requestLimit, lang);
  }
  const ok = await createGuideRequest({ guide, place, phone, lang });
  return ok ? `CON ${L.requestSent}` : conBack(L.requestFailed, lang);
}

// Pick-up area -> drivers -> driver details -> consent -> send request
async function transportFlow(data, rest, lang, phone) {
  const S = STR[lang];
  const L = U[lang];

  // Only offer areas that have drivers, so nobody hits a dead end
  const areas = data.areas.filter((a) => data.drivers.some((d) => d.area_slugs.includes(a.slug)));
  if (!areas.length) return conBack(`${S.drivers}\n${S.noDrivers}`, lang);

  const areaLabels = areas.map((a) => tr(a.name, lang));
  if (rest.length === 0) return menu(L.pickupArea, areaLabels, lang);

  const aIdx = pick(L.pickupArea, areaLabels, lang, rest[0]);
  if (aIdx < 0) return invalid(lang);
  const area = areas[aIdx];
  const title = tr(area.name, lang);
  const drivers = data.drivers.filter((d) => d.area_slugs.includes(area.slug));

  const labels = drivers.map((d) => driverLabel(d, lang));
  if (rest.length === 1) return menu(title, labels, lang);

  const dIdx = pick(title, labels, lang, rest[1]);
  if (dIdx < 0) return invalid(lang);
  const driver = drivers[dIdx];

  // Driver details, with the option to request a ride
  if (rest.length === 2) {
    const option = `\n1. ${L.requestRide}`;
    const room = MAX_SCREEN - 4 - backLine(lang).length - option.length;
    return `CON ${clip(driverDetail(driver, lang), room)}${option}${backLine(lang)}`;
  }
  if (rest[2] !== '1') return invalid(lang);

  // Consent: the driver will receive the visitor's number
  if (rest.length === 3) {
    return conBack(`${L.consent.replace('{name}', driver.name)}\n1. ${L.confirmYes}`, lang);
  }
  if (rest.length > 4 || rest[3] !== '1') return invalid(lang);

  // Send (max 3 per phone per hour)
  if (!allow(`ride-req:${normalizePhone(phone)}`, 3, 60 * 60 * 1000)) {
    return conBack(L.requestLimit, lang);
  }
  const ok = await createRideRequest({ driver, area, phone, lang });
  return ok ? `END ${L.requestSentRide}` : conBack(L.requestFailed, lang);
}

function explore(rest, lang, data, phone) {
  const L = U[lang];
  const CATS = ['attraction', 'activity'];

  if (rest.length === 0) return menu(L.main[0], L.explore, lang);

  const catIdx = Number(rest[0]) - 1;
  const category = CATS[catIdx];
  if (!category) return invalid(lang);

  const title = L.explore[catIdx];
  const items = data.places.filter((p) => p.category === category);
  const names = items.map((p) => p.name);

  if (rest.length === 1) {
    return items.length ? menu(title, names, lang) : conBack(`${title}\n${L.none}`, lang);
  }

  const idx = pick(title, names, lang, rest[1]);
  if (idx < 0) return invalid(lang);
  const place = items[idx];

 if (rest.length === 2) return menu(place.name, [L.hoursLoc, L.fees, L.smsMe, L.findGuide], lang);

  if (rest[2] === '4') {
    const gs = data.guides.filter((g) => g.place_ids.includes(place.id));
    return guideFlow(gs, rest.slice(3), lang, `${place.name}: ${STR[lang].guides}`, place, phone);
  }

  if (rest.length > 3) return invalid(lang);
  return placeAction(place, rest[2], lang, phone);

}
// Restaurants and accommodation: choose an area, then a place
function browse(category, rest, lang, data) {
  const L = U[lang];
  const S = STR[lang];

  const inCategory = data.places.filter((p) => p.category === category);
  // Only offer areas that actually have listings, so users never hit a dead end
  const areas = data.areas.filter((a) => inCategory.some((p) => p.area_slug === a.slug));

  if (rest.length === 0) {
    return areas.length
      ? menu(L.chooseLocation, areas.map((a) => tr(a.name, lang)), lang)
      : conBack(L.none, lang);
  }

  const areaIdx = pick(L.chooseLocation, areas.map((a) => tr(a.name, lang)), lang, rest[0]);
  if (areaIdx < 0) return invalid(lang);
  const area = areas[areaIdx];
  const title = tr(area.name, lang);
  const items = inCategory.filter((p) => p.area_slug === area.slug);

  if (rest.length === 1) return menu(title, items.map((p) => p.name), lang);

  const idx = pick(title, items.map((p) => p.name), lang, rest[1]);
  if (idx < 0 || rest.length > 2) return invalid(lang);
  const place = items[idx];

  // Phone first, so it is the last thing to be cut if the screen is full
  const detail =
    category === 'accommodation'
      ? feesText(place, lang)
      : `${S.hours}: ${tr(place.hours, lang) ?? S.unconfirmed}`;
  return conBack(
    `${place.name}\n${S.phone}: ${place.phone ?? S.unconfirmed}\n${detail}`,
    lang
  );
}

function emergencyScreen(contacts, lang) {
  const S = STR[lang];
  if (!contacts.length) return conBack(S.noEmergency, lang);
  const limit = MAX_SCREEN - 4 - backLine(lang).length;
  let body = `${S.emergency}:`;
  for (const c of contacts) {
    const line = `\n${tr(c.name, lang)}: ${c.phone}`;
    if ((body + line).length > limit) break;
    body += line;
  }
  return `CON ${body}${backLine(lang)}`;
}

// ---------- entry point ----------
export async function ussdFlow(rawParts, phone) {
  const path = resolvePath(rawParts.map((s) => String(s).trim()));
  if (path.length === 0) return LANGUAGE_SCREEN;

  const lang = LANG_KEYS[path[0]];
  if (!lang) return 'END Invalid choice.\n0. Back';

  if (path.length === 1) {
    setLang(phone, lang).catch((e) => console.error('setLang failed:', e.message));
    return mainMenu(lang);
  }

  const data = await getData();
  const [, choice, ...rest] = path;

  switch (choice) {
    case '1': return explore(rest, lang, data, phone);
    case '2': return browse('food', rest, lang, data);
    case '3': return browse('accommodation', rest, lang, data);
    case '4': return guideFlow(data.guides, rest, lang, STR[lang].guides, null, phone);
    case '5': return transportFlow(data, rest, lang, phone);
    case '6': return emergencyScreen(data.contacts, lang);
    case '7': return `END ${U[lang].bye}`;
    default: return invalid(lang);
  };
}