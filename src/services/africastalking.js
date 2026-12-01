import AfricasTalking from 'africastalking';
import { config } from '../config.js';

let sms = null; // created on first real send

export async function sendSms(to, message) {
  // Dry-run: no AT key yet, so just show what would be sent
  if (!config.at.apiKey) {
    console.log(`\n[SMS dry-run] to ${to}:\n${message}\n`);
    return;
  }

  if (!sms) {
    sms = AfricasTalking({ apiKey: config.at.apiKey, username: config.at.username }).SMS;
  }

  const opts = { to: [to], message };
  if (config.at.from) opts.from = config.at.from;

  const result = await sms.send(opts);
  const recipients = result?.SMSMessageData?.Recipients ?? [];
  console.log('SMS result:', JSON.stringify(recipients.map((r) => ({ to: r.number, status: r.status }))));
  return result;
}