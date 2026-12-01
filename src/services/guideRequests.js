import { supabase } from '../db/supabase.js';
import { sendSms } from './africastalking.js';
import { normalizePhone } from '../utils/phone.js';

// Saves the request, then notifies the guide and the tourist by SMS.
// Returns true if the request was saved.
export async function createGuideRequest({ guide, place, phone, lang }) {
  const tourist = normalizePhone(phone);

  const { error } = await supabase.from('guide_requests').insert({
    guide_id: guide.id,
    place_id: place?.id ?? null,
    tourist_phone: tourist,
    lang,
  });
  if (error) {
    console.error('guide request save failed:', error.message);
    return false;
  }

  const where = place ? ` for ${place.name}` : '';
  const toGuide = `SafariLink: a visitor (${tourist}) wants a guide${where}. Please call or text them.`;
  const toTourist = `SafariLink: your request${where} was sent to ${guide.name}. They may contact you on this number. Guide phone: ${guide.phone}`;

  // SMS is best effort: a failed text must not undo a saved request
  sendSms(guide.phone, toGuide).catch((e) => console.error('guide SMS failed:', e.message));
  sendSms(tourist, toTourist).catch((e) => console.error('tourist SMS failed:', e.message));

  return true;
}