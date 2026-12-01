import crypto from 'crypto';
import { supabase } from './supabase.js';
import { config } from '../config.js';
import { normalizePhone } from '../utils/phone.js';

// Phone numbers are personal data, so we store only a salted hash.
const hash = (phone) =>
  crypto.createHash('sha256').update(normalizePhone(phone) + config.salt).digest('hex');

// The dataset is small, so keep it in memory for 60 seconds.
// This keeps USSD fast, with no database call on most requests.
let cache = { at: 0, data: null };

export async function getData() {
  if (cache.data && Date.now() - cache.at < 60_000) return cache.data;

  const [a, p, t, e, g, d] = await Promise.all([
    supabase.from('areas').select('*').order('sort_order'),
    supabase.from('places').select('*').eq('is_active', true).order('sort_order'),
    supabase.from('transport_options').select('*').order('sort_order'),
    supabase.from('emergency_contacts').select('*').order('sort_order'),
    supabase.from('guides').select('*, guide_places(place_id)')
      .eq('is_active', true).eq('is_verified', true).order('name'),
    supabase.from('drivers').select('*')
      .eq('is_active', true).eq('is_verified', true).order('name'),
  ]);
  for (const r of [a, p, t, e, g, d]) if (r.error) throw r.error;

  const guides = g.data.map((x) => ({
    ...x,
    place_ids: (x.guide_places || []).map((gp) => gp.place_id),
  }));

  cache = {
    at: Date.now(),
    data: { areas: a.data, places: p.data, transport: t.data, contacts: e.data, guides, drivers: d.data },
  };
  return cache.data;
}

export async function getLang(phone) {
  const { data } = await supabase
    .from('user_prefs').select('lang').eq('phone_hash', hash(phone)).maybeSingle();
  return data?.lang || 'en';
}

export async function setLang(phone, lang) {
  await supabase.from('user_prefs')
    .upsert({ phone_hash: hash(phone), lang, updated_at: new Date().toISOString() });
}

export async function logQuery({ channel, phone, query, intent, matched }) {
  await supabase.from('query_logs')
    .insert({ channel, phone_hash: hash(phone), query, intent, matched });
}