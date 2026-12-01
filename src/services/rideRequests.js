import { supabase } from '../db/supabase.js';
import { sendSms } from './africastalking.js';
import { normalizePhone } from '../utils/phone.js';

// Saves the ride request, then notifies the driver and the visitor by SMS.
export async function createRideRequest({ driver, area, phone, lang }) {
  const tourist = normalizePhone(phone);

  const { error } = await supabase.from('ride_requests').insert({
    driver_id: driver.id,
    pickup_area: area?.slug ?? null,
    tourist_phone: tourist,
    lang,
  });
  if (error) {
    console.error('ride request save failed:', error.message);
    return false;
  }

  const from = area ? ` from ${area.name?.en ?? area.slug}` : '';
  const plate = driver.plate ? ` Plate: ${driver.plate}.` : '';
  const toDriver = `SafariLink: a visitor (${tourist}) needs a ride${from}. Please call or text them.`;
  const toTourist = `SafariLink: your ride request${from} was sent to ${driver.name}.${plate} Driver phone: ${driver.phone}`;

  // SMS is best effort: a failed text must not undo a saved request
  sendSms(driver.phone, toDriver).catch((e) => console.error('driver SMS failed:', e.message));
  sendSms(tourist, toTourist).catch((e) => console.error('tourist SMS failed:', e.message));

  return true;
}