import { Router } from 'express';
import { ussdFlow } from '../core/ussdFlow.js';

export const ussd = Router();

// Africa's Talking POSTs form fields: sessionId, serviceCode, phoneNumber, networkCode, text
// We reply with plain text that starts with "CON " (continue) or "END " (finish).
ussd.post('/', async (req, res) => {
  try {
    const { phoneNumber, text = '' } = req.body || {};
    if (!phoneNumber) return res.type('text/plain').send('END Invalid request.');

    const parts = text === '' ? [] : String(text).split('*');
    const reply = await ussdFlow(parts, phoneNumber);
    res.type('text/plain').send(reply);
  } catch (e) {
    console.error('USSD error:', e);
    res.type('text/plain').send('END Service temporarily unavailable. Please try again.');
  }
});