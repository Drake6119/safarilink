import { feesText, placeText } from '../src/core/formatters.js';
import { getData } from '../src/db/queries.js';

const data = await getData();
const fort = data.places.find((p) => p.slug === 'fort-jesus');

console.log('--- WhatsApp / EN ---\n' + placeText(fort, 'en', 'whatsapp'));
console.log('\n--- Hours only / SW ---\n' + placeText(fort, 'sw', 'whatsapp', 'hours'));
console.log('\n--- SMS / DE ---\n' + placeText(fort, 'de', 'sms'));

const fake = {
  fees: {
    currency: 'KES',
    resident: { adult: 100, child: null },
    non_resident: { adult: 500, child: 250 },
    guide_fee: null,
  },
};
console.log('\n--- Fees test (fake numbers, for testing only) / EN ---\n' + feesText(fake, 'en'));
process.exit(0);