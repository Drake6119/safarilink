import { STR } from './i18n.js';

const S_ = (lang) => STR[lang] ?? STR.en;

// Pick a translation, falling back to English
export const tr = (field, lang) => field?.[lang] ?? field?.en ?? null;

// "..." (not the single "…" character) keeps SMS in the cheaper encoding
export const clip = (s, n) => (s.length <= n ? s : s.slice(0, n - 3) + '...');

export function feesText(place, lang, compact = false) {
  const S = S_(lang);
  const f = place.fees;
  if (!f) return S.unconfirmed;
  if (f.free) return S.free;

  // Accommodation: price per night
  if ('per_night_from' in f || 'per_night_to' in f) {
    if (f.per_night_from == null && f.per_night_to == null) return S.unconfirmed;
    const cur = f.currency || 'KES';
    const m = (v) => (v == null ? S.tbc : `${cur} ${v}`);
    return `${m(f.per_night_from)} - ${m(f.per_night_to)} ${S.perNight}`;
  }

  // Attractions with tiers (each tier has its own currency)
  if (Array.isArray(f.tiers)) {
    const known = f.tiers.some((t) => t.adult != null || t.child != null) || f.guide_fee != null;
    if (!known) return S.unconfirmed;
    const v = (x) => (x == null ? S.tbc : x);
    const lines = [`${S.adult} / ${S.child}`];
    for (const t of f.tiers) {
      lines.push(`${tr(t.label, lang) ?? ''}: ${t.currency || 'KES'} ${v(t.adult)} / ${v(t.child)}`);
    }
    if (f.guide_fee != null) lines.push(`${S.guideFee}: KES ${f.guide_fee}`);
    const note = compact ? null : tr(f.note, lang);
    if (note) lines.push(note);
    return lines.join('\n');
  }

  // Older two-tier format (resident / non_resident)
  const cur = f.currency || 'KES';
  const m = (x) => (x == null ? S.tbc : `${cur} ${x}`);
  const r = f.resident;
  const n = f.non_resident;
  const allNull = [r?.adult, r?.child, n?.adult, n?.child, f.guide_fee].every((x) => x == null);
  if (allNull) return S.unconfirmed;
  const lines = [];
  if (r) lines.push(`${S.resident}: ${S.adult} ${m(r.adult)}, ${S.child} ${m(r.child)}`);
  if (n) lines.push(`${S.nonResident}: ${S.adult} ${m(n.adult)}, ${S.child} ${m(n.child)}`);
  lines.push(`${S.guideFee}: ${m(f.guide_fee)}`);
  return lines.join('\n');
}

// `only` can be 'hours' | 'fees' | 'directions' for a focused answer
export function placeText(p, lang, channel, only) {
  const S = S_(lang);
  const fees = feesText(p, lang, channel === 'sms' || channel === 'ussd');

  const row = {
    hours: `${S.hours}: ${tr(p.hours, lang) ?? S.unconfirmed}`,
    fees: fees.includes('\n') ? `${S.fees}:\n${fees}` : `${S.fees}: ${fees}`,
    directions: `${S.directions}: ${tr(p.directions, lang) ?? S.unconfirmed}`,
  };
  const ver = p.last_verified_at ? `${S.verified}: ${p.last_verified_at}` : S.notVerified;

  if (only) return `${p.name}\n${row[only]}\n${ver}`;

  const lines = [p.name, tr(p.description, lang), row.hours, row.fees, row.directions];
  if (p.phone) lines.push(`${S.phone}: ${p.phone}`);
  lines.push(ver);

  const body = lines.filter(Boolean).join('\n');
  return channel === 'sms' ? clip(body, 459) : body; // max 3 SMS segments
}

export function listText(title, items) {
  return `${title}:\n` + items.map((x, i) => `${i + 1}. ${x}`).join('\n');
}

export function emergencyText(contacts, lang) {
  const S = S_(lang);
  if (!contacts.length) return S.noEmergency;
  return `${S.emergency}:\n` + contacts.map((c) => `${tr(c.name, lang)}: ${c.phone}`).join('\n');
}

export function transportText(t, lang) {
  return `${tr(t.title, lang)}\n${tr(t.info, lang) ?? S_(lang).unconfirmed}`;
}


// ---- Guides ----
const LANG_NAMES = { en: 'English', sw: 'Kiswahili', de: 'Deutsch', fr: 'Francais' };
const langList = (arr) => (arr || []).map((l) => LANG_NAMES[l] ?? l).join(', ');
const rateText = (g, lang) => (g.daily_rate_kes == null ? S_(lang).tbc : `KES ${g.daily_rate_kes}`);

// One line for USSD lists: "Name - KES 3000"
export function guideLabel(g) {
  return g.daily_rate_kes == null ? g.name : `${g.name} - KES ${g.daily_rate_kes}`;
}

export function guideDetail(g, lang) {
  const S = S_(lang);
  return (
    `${g.name}\n` +
    `${S.languages}: ${langList(g.languages)}\n` +
    `${S.dailyRate}: ${rateText(g, lang)}\n` +
    `${S.guidePhone}: ${g.phone}`
  );
}

// For SMS / WhatsApp. Whole guides only, so a phone number is never cut in half.
export function guideListText(list, lang, channel, placeName) {
  const S = S_(lang);
  if (!list.length) return placeName ? S.noGuidesPlace : S.noGuides;
  const title = placeName ? `${S.guides} - ${placeName}` : S.guides;
  const max = channel === 'sms' ? 459 : Infinity;

  let out = `${title}:`;
  let shown = 0;
  for (const g of list.slice(0, 10)) {
    const block = `\n\n${guideDetail(g, lang)}`;
    if (shown > 0 && (out + block).length > max) break;
    out += block;
    shown++;
  }
  return out;
}


// ---- Drivers ----
const vehicleName = (v, lang) => (v === 'tuktuk' ? S_(lang).vehicleTuktuk : S_(lang).vehicleTaxi);

// One line for USSD lists: "Hassan Mwinyi - Taxi"
export function driverLabel(d, lang) {
  return `${d.name} - ${vehicleName(d.vehicle, lang)}`;
}

// Phone comes before the fare note, so if a screen is too long the note is cut first, never the number
export function driverDetail(d, lang) {
  const S = S_(lang);
  const lines = [d.name, vehicleName(d.vehicle, lang), `${S.languages}: ${langList(d.languages)}`];
  if (d.plate) lines.push(`${S.plate}: ${d.plate}`);
  lines.push(`${S.guidePhone}: ${d.phone}`);
  lines.push(`${S.fare}: ${tr(d.fare_note, lang) ?? S.fareDefault}`);
  return lines.join('\n');
}

// For SMS / WhatsApp. Whole drivers only.
export function driverListText(list, lang, channel, areaName) {
  const S = S_(lang);
  if (!list.length) return areaName ? S.noDriversArea : S.noDrivers;
  const title = areaName ? `${S.drivers} - ${areaName}` : S.drivers;
  const max = channel === 'sms' ? 459 : Infinity;

  let out = `${title}:`;
  let shown = 0;
  for (const d of list.slice(0, 10)) {
    const block = `\n\n${driverDetail(d, lang)}`;
    if (shown > 0 && (out + block).length > max) break;
    out += block;
    shown++;
  }
  return out;
}