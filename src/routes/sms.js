import { Router } from 'express';
import { handleMessage } from '../core/assistant.js';
import { sendSms } from '../services/africastalking.js';
import { normalizePhone } from '../utils/phone.js';
import { allow } from '../utils/rateLimit.js';

export const sms = Router();

// Africa's Talking POSTs: from, to, text, date, id, linkId
sms.post('/', async (req, res) => {
  res.sendStatus(200); // acknowledge immediately, reply afterwards

  try {
    const { from, text } = req.body || {};
    if (!from || !text) return;

    // Max 20 questions per phone per hour. Extra messages are ignored (no reply, no cost).
    if (!allow(`sms-in:${normalizePhone(from)}`, 20, 60 * 60 * 1000)) {
      console.warn('SMS rate limit hit for', normalizePhone(from));
      return;
    }

    const reply = await handleMessage({ channel: 'sms', phone: from, text });
    await sendSms(from, reply);
  } catch (e) {
    console.error('SMS handler error:', e);
  }
});