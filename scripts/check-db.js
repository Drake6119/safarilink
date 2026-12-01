import { getData, getLang, setLang } from '../src/db/queries.js';

const data = await getData();
console.log('Areas:', data.areas.map((a) => a.slug));
console.log('Places:', data.places.map((p) => p.name));
console.log('Transport:', data.transport.length, '| Contacts:', data.contacts.length);

// Language preference test: the three phone formats should be the SAME person
await setLang('0712345678', 'sw');
console.log('Lang (+254 format):', await getLang('+254712345678'));
console.log('Lang (254 format): ', await getLang('254712345678'));
console.log('Lang (unknown phone):', await getLang('+254799999999'));
console.log('Guides:', data.guides.map((g) => `${g.name} [${g.place_ids.length} places]`));
console.log('Drivers:', data.drivers.map((d) => `${d.name} [${d.vehicle}, ${d.area_slugs.length} areas]`));
process.exit(0);