// Converts any phone format to E.164 so the same person always matches.
export function normalizePhone(raw = '') {
  const p = String(raw).replace(/[\s\-()]/g, '');
  if (p.startsWith('+')) return p;
  if (/^0[17]\d{8}$/.test(p)) return `+254${p.slice(1)}`; // Kenyan local format
  return `+${p}`; // already includes a country code, e.g. 254...
}