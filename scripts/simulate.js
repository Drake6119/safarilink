import { handleMessage } from '../src/core/assistant.js';

const args = process.argv.slice(2);
const channel = args[0] === '--sms' ? 'sms' : 'whatsapp';
const text = (channel === 'sms' ? args.slice(1) : args).join(' ');

// A fixed test phone number, so language changes persist between runs
const reply = await handleMessage({ channel, phone: '+254700000001', text });
console.log(`\n[${channel}] > ${text}\n\n${reply}\n`);