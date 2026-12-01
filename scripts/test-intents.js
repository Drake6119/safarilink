import { understand } from '../src/core/intents.js';
import { getData } from '../src/db/queries.js';

const data = await getData();

const cases = [
  ['Fort Jesus opening hours', { intent: 'place', slug: 'fort-jesus', field: 'hours' }],
  ['where is fort jesus', { intent: 'place', slug: 'fort-jesus', field: 'directions' }],
  ['ngome ya yesu bei', { intent: 'place', slug: 'fort-jesus', field: 'fees' }],
  ['Fort Jesus Öffnungszeiten', { intent: 'place', slug: 'fort-jesus', field: 'hours' }],
  ['Fort Jesus horaires', { intent: 'place', slug: 'fort-jesus', field: 'hours' }],
  ['haller park', { intent: 'place', slug: 'haller-park' }],
  ['restaurants in nyali', { intent: 'category', category: 'food', area: 'nyali' }],
  ['hoteli mtwapa', { intent: 'category', category: 'accommodation', area: 'mtwapa' }],
  ['restaurants in old town', { intent: 'category', category: 'food', area: 'old-town' }],
  ['attractions', { intent: 'category', category: 'attraction' }],
  ['Sehenswürdigkeiten', { intent: 'category', category: 'attraction' }],
  ['plage', { intent: 'category', category: 'beach' }],
  ['where can I find a tuk tuk', { intent: 'drivers' }],
  ['transport', { intent: 'transport' }],
  ['nyali', { intent: 'area', area: 'nyali' }],
  ['police', { intent: 'emergency' }],
  ['dharura', { intent: 'emergency' }],
  ['Notfall', { intent: 'emergency' }],
  ['urgence', { intent: 'emergency' }],
  ['hospital near nyali', { intent: 'emergency' }],
  ['hello', { intent: 'help' }],
  ['LANG SW', { intent: 'lang', lang: 'sw' }],
  ['Deutsch', { intent: 'lang', lang: 'de' }],
  ['asdfgh', { intent: 'unknown' }],
];

let failed = 0;
for (const [q, expected] of cases) {
  const r = understand(q, data);
  const got = {
    intent: r.intent,
    slug: r.place?.slug,
    field: r.field,
    category: r.category,
    area: r.area,
    lang: r.lang,
    mode: r.transport?.mode,
  };
  const ok = Object.entries(expected).every(([k, v]) => got[k] === v);
  if (!ok) failed++;
  console.log(ok ? 'PASS' : 'FAIL', '|', q, ok ? '' : `\n     expected ${JSON.stringify(expected)}\n     got      ${JSON.stringify(got)}`);
}
console.log(`\n${cases.length - failed}/${cases.length} passed`);