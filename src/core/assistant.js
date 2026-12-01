import { getData, getLang, logQuery, setLang } from '../db/queries.js';
import { placeText, emergencyText, transportText, guideListText, driverListText, tr } from './formatters.js';
import { CAT, HINT, STR } from './i18n.js';
import { understand } from './intents.js';

const bullets = (items) => items.map((x) => `- ${x}`).join('\n');

function listReply(title, names, lang) {
  if (!names.length) return `${title}: ${HINT[lang].empty}`;
  return `${title}:\n${bullets(names)}\n${HINT[lang].replyName}`;
}

export async function handleMessage({ channel, phone, text }) {
  const query = String(text ?? '').trim();
  const [data, savedLang] = await Promise.all([getData(), getLang(phone)]);
  let lang = STR[savedLang] ? savedLang : 'en';

  const r = understand(query, data);
  let reply;

  switch (r.intent) {
    case 'lang':
      await setLang(phone, r.lang);
      lang = r.lang;
      reply = STR[lang].langSet;
      break;

    case 'help':
      reply = `${STR[lang].welcome}\n${STR[lang].help}`;
      break;

    case 'place':
      reply = placeText(r.place, lang, channel, r.field);
      break;

    case 'category': {
      const areaRow = data.areas.find((a) => a.slug === r.area);
      const items = data.places.filter(
        (p) => p.category === r.category && (!r.area || p.area_slug === r.area)
      );
      const title = areaRow
        ? `${CAT[lang][r.category]} - ${tr(areaRow.name, lang)}`
        : CAT[lang][r.category];
      reply = listReply(title, items.map((p) => p.name), lang);
      break;
    }

    case 'area': {
      const areaRow = data.areas.find((a) => a.slug === r.area);
      const items = data.places.filter((p) => p.area_slug === r.area);
      reply = listReply(tr(areaRow.name, lang), items.map((p) => p.name), lang);
      break;
    }

    case 'transport_mode':
      reply = transportText(r.transport, lang);
      break;

    case 'transport':
      reply = listReply(CAT[lang].transport, data.transport.map((t) => tr(t.title, lang)), lang);
      break;

    case 'emergency':
      reply = emergencyText(data.contacts, lang);
      break;


    case 'drivers': {
      const areaRow = data.areas.find((a) => a.slug === r.area);
      let list = data.drivers;
      if (r.vehicle) list = list.filter((d) => d.vehicle === r.vehicle);
      if (r.area) list = list.filter((d) => d.area_slugs.includes(r.area));
      reply = driverListText(list, lang, channel, areaRow ? tr(areaRow.name, lang) : null);
      break;
    }  

      

    default:
      reply = STR[lang].notFound;
  }

  // Log in the background. A logging failure must never break a reply.
  logQuery({ channel, phone, query, intent: r.intent, matched: r.intent !== 'unknown' })
    .catch((e) => console.error('log failed:', e.message));

  return reply;
}